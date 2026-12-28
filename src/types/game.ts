export type Suit = 'H' | 'D' | 'C' | 'S';
export type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

export interface Card {
  id: string; // rank + suit, e.g. "10H"
  rank: Rank;
  suit: Suit;
}

export interface Player {
  id: string;
  hand: Card[];
}

// Rules the manager hasn't confirmed yet. Defaults are in engine.ts.
export interface RuleOptions {
  allowDrawWithMatch: boolean;
  reshuffleWhenEmpty: boolean;
}

export interface RoundResult {
  declarerId: string;
  handTotals: Record<string, number>;
  lowestPlayerIds: string[];
  // null when two or more players share the lowest total (tie rule undecided)
  winnerId: string | null;
  outcome: 'correct' | 'incorrect' | 'tie';
}

export interface RoundState {
  players: Player[];
  drawPile: Card[];
  discardPile: Card[]; // the last card is the top
  currentPlayerIndex: number;
  status: 'active' | 'finished';
  rules: RuleOptions;
  result: RoundResult | null;
}

export type GameAction =
  | { type: 'play'; playerId: string; cardIds: string[] }
  | { type: 'draw'; playerId: string }
  | { type: 'declare'; playerId: string };

export type GameError =
  | 'round_finished'
  | 'not_your_turn'
  | 'no_cards_selected'
  | 'duplicate_cards'
  | 'card_not_in_hand'
  | 'rank_mismatch'
  | 'has_matching_card'
  | 'draw_pile_empty';

export type ActionResult =
  | { ok: true; state: RoundState }
  | { ok: false; error: GameError };
