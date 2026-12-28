// The game engine: every action returns a new state and never mutates the old one.
import type { ActionResult, GameAction, GameError, RoundState, RuleOptions } from '../../../types/game';
import { createDeck, RandomInt, shuffle } from './deck';
import { hasPlayableCard, isPlayable, resolveDeclaration } from './rules';

export const HAND_SIZE = 5;

// PROPOSED DEFAULTS from the spec, pending manager approval
export const DEFAULT_RULES: RuleOptions = {
  allowDrawWithMatch: false,
  reshuffleWhenEmpty: true,
};

type Options = {
  // Who starts is undecided, so the caller chooses
  startingPlayerIndex?: number;
  rules?: Partial<RuleOptions>;
};

export function createRound(playerIds: string[], randomInt: RandomInt, options: Options = {}): RoundState {
  const { startingPlayerIndex = 0, rules } = options;
  const count = playerIds.length;

  if (count < 2 || count > 5) throw new Error('A round needs 2 to 5 players');
  if (new Set(playerIds).size !== count) throw new Error('Player IDs must be unique');
  if (!Number.isInteger(startingPlayerIndex) || startingPlayerIndex < 0 || startingPlayerIndex >= count) {
    throw new Error('Invalid starting player');
  }

  const deck = shuffle(createDeck(), randomInt);
  const players = playerIds.map((id, i) => ({
    id,
    hand: deck.slice(i * HAND_SIZE, (i + 1) * HAND_SIZE),
  }));
  const [firstDiscard, ...drawPile] = deck.slice(count * HAND_SIZE);

  return {
    players,
    drawPile,
    discardPile: [firstDiscard],
    currentPlayerIndex: startingPlayerIndex,
    status: 'active',
    rules: { ...DEFAULT_RULES, ...rules },
    result: null,
  };
}

const fail = (error: GameError): ActionResult => ({ ok: false, error });

const nextIndex = (state: RoundState) => (state.currentPlayerIndex + 1) % state.players.length;

export function applyAction(state: RoundState, action: GameAction, randomInt: RandomInt): ActionResult {
  if (state.status !== 'active') return fail('round_finished');

  const player = state.players[state.currentPlayerIndex];
  if (action.playerId !== player.id) return fail('not_your_turn');

  const top = state.discardPile[state.discardPile.length - 1];
  const withHand = (hand: typeof player.hand) =>
    state.players.map((p) => (p.id === player.id ? { ...p, hand } : p));

  switch (action.type) {
    case 'play': {
      const ids = new Set(action.cardIds);
      if (ids.size === 0) return fail('no_cards_selected');
      if (ids.size !== action.cardIds.length) return fail('duplicate_cards');

      const selected = player.hand.filter((card) => ids.has(card.id));
      if (selected.length !== ids.size) return fail('card_not_in_hand');
      // All or nothing: one wrong card rejects the whole play
      if (!selected.every((card) => isPlayable(card, top))) return fail('rank_mismatch');

      return {
        ok: true,
        state: {
          ...state,
          players: withHand(player.hand.filter((card) => !ids.has(card.id))),
          discardPile: [...state.discardPile, ...selected],
          currentPlayerIndex: nextIndex(state),
        },
      };
    }

    case 'draw': {
      if (!state.rules.allowDrawWithMatch && hasPlayableCard(player.hand, top)) {
        return fail('has_matching_card');
      }

      let { drawPile, discardPile } = state;
      if (drawPile.length === 0 && state.rules.reshuffleWhenEmpty) {
        drawPile = shuffle(discardPile.slice(0, -1), randomInt);
        discardPile = [top];
      }
      if (drawPile.length === 0) return fail('draw_pile_empty');

      const [drawn, ...rest] = drawPile;
      // The turn passes at once, so the drawn card can't be played this turn
      return {
        ok: true,
        state: {
          ...state,
          players: withHand([...player.hand, drawn]),
          drawPile: rest,
          discardPile,
          currentPlayerIndex: nextIndex(state),
        },
      };
    }

    case 'declare':
      return {
        ok: true,
        state: { ...state, status: 'finished', result: resolveDeclaration(state.players, player.id) },
      };
  }
}
