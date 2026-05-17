# API Reference

## Authentication

YUGIDEX relies on ed25519 signatures. Clients must sign a timestamped nonce to authenticate API calls. Pass the signature in the `Authorization` header.

## REST Endpoints

### `GET /api/v1/player/:address`
Retrieves a player's profile, including their active $SUMMON locked allocation, free supply, and current ELO.

**Response (200 OK):**
```json
{
  "address": "WalletPubkeyHere...",
  "total_supply_owned": 0.05,
  "total_locked": 0.015,
  "deficit_active": false,
  "elo": 1250,
  "xp": 340
}
```

### `POST /api/v1/decks`
Saves a new 40-card deck configuration.

**Parameters:**
- `name` (string): Deck name (max 24 chars)
- `cards` (string[]): Array of exactly 40 cNFT Asset IDs owned by the caller.

**Response (201 Created):**
```json
{
  "deck_id": "uuid-v4",
  "name": "Dragon Slayer",
  "status": "valid"
}
```

## WebSocket Events

Connect to `wss://api.yugidex.fun/battle` for real-time matchmaking.

### Client -> Server
- `join_queue`: Payload `{ deck_id: string, mode: "ranked" | "practice" }`
- `play_card`: Payload `{ match_id: string, card_id: string }`

### Server -> Client
- `match_found`: Contains opponent data and the initial drawn hand (5 cards).
- `round_resolved`: Emitted when both players have selected a card. Contains the winner of the round and updated health/score.
- `match_over`: Contains final results and ELO changes.
