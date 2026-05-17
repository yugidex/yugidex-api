# YUGIDEX API Documentation

This repository contains the API specs and TypeScript SDK for interacting with the YUGIDEX off-chain infrastructure (Matchmaking, Deck Management, and Player Stats).

## Quick Start

The SDK is written in TypeScript and provides a clean wrapper around our REST endpoints and WebSocket matchmaking events.

### Installation

```bash
npm install @yugidex/sdk @solana/web3.js
```

### Authentication

All mutating requests require a signed message from the player's Solana wallet to verify identity without relying on persistent sessions.

## Documentation

- [API Reference](API.md)
- [Basic Usage Example](examples/basic-usage.ts)
