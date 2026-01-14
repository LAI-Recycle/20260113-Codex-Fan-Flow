# Fan-Flow MVP Engineering Spec (v1.1)

## Scope
- Focus: catalog-linked collections, altar layout, wishlist, matching, community feed, and exchange requests.
- Storage: DB is abstracted behind a repository interface. Current implementation uses JSON seed data in `data/seed`.

## Constraints and assumptions
- DAU target: ~1,000.
- Location: city-level only. No precise coordinates are stored.
- Matching: perfect match only (A has B wants, B has A wants).
- UI themes are driven by idol/theme metadata; only a single theme per idol in MVP.

## Core data model (logical)

### User
- user_id (string, unique)
- display_name (string)
- city (string)
- location_consent (bool)
- followed_idols (string[])
- badges (string[])
- created_at (timestamp)

### Idol
- idol_id (string, unique)
- name (string)
- theme_color (string)

### CatalogItem
- item_id (string, unique)
- idol_id (string, FK -> Idol)
- series_id (string)
- name (string)
- type (enum: card, standee, other)
- rarity (enum: common, rare, ultra)
- image_url (string)

### CollectionItem
- collection_id (string, unique)
- user_id (string, FK -> User)
- item_id (string, FK -> CatalogItem)
- tag (enum: display_only, seeking_trade, open_to_trade, duplicate)
- quantity (int >= 1)
- note (string, optional)
- updated_at (timestamp)

Uniqueness: (user_id, item_id) should be unique in MVP; quantity models duplicates.

### WishlistItem
- wishlist_id (string, unique)
- user_id (string, FK -> User)
- item_id (string, FK -> CatalogItem)
- created_at (timestamp)

Uniqueness: (user_id, item_id) should be unique.

### AltarLayout
- layout_id (string, unique)
- user_id (string, FK -> User)
- title (string)
- theme_color (string)
- grid (array of { slot, item_id })
- updated_at (timestamp)

### ActivityEvent
- event_id (string, unique)
- user_id (string)
- type (enum: altar_updated, item_uploaded, rare_item_added)
- item_id (string, optional)
- created_at (timestamp)

### MatchPair
- match_id (string, unique)
- user_a_id (string)
- user_b_id (string)
- item_a_id (string)
- item_b_id (string)
- city (string, optional)
- status (enum: active, dismissed, expired)
- created_at (timestamp)

Idempotency key: hash(user_a_id, user_b_id, item_a_id, item_b_id).

### ExchangeRequest
- request_id (string, unique)
- match_id (string, FK -> MatchPair)
- sender_id (string)
- receiver_id (string)
- message (string)
- status (enum: pending, accepted, declined, canceled)
- created_at (timestamp)

## Repository interface (DB-agnostic)
Use these interfaces for all data access. For MVP, back them with JSON in `data/seed`.

```ts
export interface DataStore {
  // Users and idols
  getUser(userId: string): Promise<User | null>;
  listUsersByIdol(idolId: string): Promise<User[]>;
  getIdol(idolId: string): Promise<Idol | null>;

  // Catalog
  listCatalogItems(idolId?: string, seriesId?: string): Promise<CatalogItem[]>;
  getCatalogItem(itemId: string): Promise<CatalogItem | null>;

  // Collection
  listUserCollection(userId: string): Promise<CollectionItem[]>;
  upsertCollectionItem(input: CollectionItemInput): Promise<CollectionItem>;
  updateCollectionTag(collectionId: string, tag: CollectionTag): Promise<void>;

  // Wishlist
  listUserWishlist(userId: string): Promise<WishlistItem[]>;
  addWishlistItem(userId: string, itemId: string): Promise<WishlistItem>;
  removeWishlistItem(wishlistId: string): Promise<void>;

  // Altar
  getAltarLayout(userId: string): Promise<AltarLayout | null>;
  saveAltarLayout(input: AltarLayoutInput): Promise<AltarLayout>;

  // Activity
  addActivityEvent(input: ActivityEventInput): Promise<ActivityEvent>;
  listActivityFeed(idolId: string, limit: number): Promise<ActivityEvent[]>;

  // Matching
  listOpenTradeItems(itemId: string): Promise<CollectionItem[]>;
  listSeekingItems(itemId: string): Promise<CollectionItem[]>;
  createMatchPair(input: MatchPairInput): Promise<MatchPair>;
  listUserMatches(userId: string): Promise<MatchPair[]>;

  // Exchange
  createExchangeRequest(input: ExchangeRequestInput): Promise<ExchangeRequest>;
  updateExchangeStatus(requestId: string, status: ExchangeStatus): Promise<void>;
}
```

## Matching logic (perfect match)
Trigger on:
- user updates collection tag to `open_to_trade` or `seeking_trade`
- user updates wishlist
- scheduled sweep (e.g. every 30 minutes)

Steps:
1. For each user U, build offer set = items tagged `open_to_trade` or `duplicate`.
2. Build wish set = wishlist items.
3. For each item X in offer set, find users V whose wishlist includes X.
4. For each candidate V, check if V has an offer item Y that U wants.
5. Apply city filter if both users have `location_consent`; match only if cities are equal.
6. Create MatchPair with idempotency key to avoid duplicates.

## Notifications
- On MatchPair created -> send to both users; throttle by idempotency key.
- On ExchangeRequest -> notify receiver.

## MVP API surface (suggested)
- GET /idols/{idol_id}
- GET /catalog?idol_id=&series_id=
- GET /users/{user_id}/altar
- PUT /users/{user_id}/altar
- GET /users/{user_id}/collection
- POST /users/{user_id}/collection
- PATCH /collections/{collection_id}
- GET /users/{user_id}/wishlist
- POST /users/{user_id}/wishlist
- DELETE /wishlist/{wishlist_id}
- GET /users/{user_id}/matches
- POST /matches/{match_id}/exchange-requests
- GET /feed?idol_id=

## Fake data
Seed data is stored under `data/seed` and mirrors the logical model.
- users.json
- idols.json
- catalog_items.json
- collections.json
- wishlist.json
- altar_layouts.json
- activities.json
- matches.json
- exchange_requests.json

## Telemetry (KPIs)
- event: collection_item_added
- event: match_pair_created
- event: altar_viewed
- event: exchange_request_sent

## Backlog hooks
- escrow flow and payment/fulfillment
- AR altar projection
