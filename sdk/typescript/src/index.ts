import { Connection, PublicKey } from '@solana/web3.js';
import axios, { AxiosInstance } from 'axios';

export interface PlayerStats {
  address: string;
  total_supply_owned: number;
  total_locked: number;
  deficit_active: boolean;
  elo: number;
  xp: number;
}

export class YugidexClient {
  private api: AxiosInstance;

  constructor(baseURL: string = 'https://api.yugidex.fun/api/v1') {
    this.api = axios.create({ baseURL });
  }

  /**
   * Set the authentication signature for subsequent requests.
   */
  public setAuthSignature(signature: string) {
    this.api.defaults.headers.common['Authorization'] = `Bearer ${signature}`;
  }

  /**
   * Fetch player profile and stats.
   */
  public async getPlayer(address: string | PublicKey): Promise<PlayerStats> {
    const pubkey = typeof address === 'string' ? address : address.toBase58();
    const response = await this.api.get(`/player/${pubkey}`);
    return response.data;
  }

  /**
   * Save a newly configured 40-card deck.
   */
  public async saveDeck(name: string, cards: string[]): Promise<any> {
    if (cards.length !== 40) {
      throw new Error('A YUGIDEX deck must contain exactly 40 cards.');
    }
    const response = await this.api.post('/decks', { name, cards });
    return response.data;
  }
}
