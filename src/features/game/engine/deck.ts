import type { Card, Rank, Suit } from '../../../types/game';

// Returns an integer from 0 up to, but not including, maxExclusive
export type RandomInt = (maxExclusive: number) => number;

export const SUITS: Suit[] = ['H', 'D', 'C', 'S'];
export const RANKS: Rank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export const createDeck = (): Card[] =>
  SUITS.flatMap((suit) => RANKS.map((rank) => ({ id: `${rank}${suit}`, rank, suit })));

// Fisher-Yates. Returns a new array.
export function shuffle(cards: Card[], randomInt: RandomInt): Card[] {
  const result = [...cards];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
