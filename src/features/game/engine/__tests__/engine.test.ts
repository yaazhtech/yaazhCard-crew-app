import { describe, expect, it } from '@jest/globals';

import type { Card, GameAction, Rank, RoundState, Suit } from '../../../../types/game';
import { createDeck } from '../deck';
import { applyAction, createRound, DEFAULT_RULES } from '../engine';
import { cardPoints, handTotal, resolveDeclaration } from '../rules';

const random = () => 0;

// card('10H') -> ten of hearts
const card = (id: string): Card => ({ id, rank: id.slice(0, -1) as Rank, suit: id.slice(-1) as Suit });
const hand = (...ids: string[]) => ids.map(card);

const makeState = (overrides: Partial<RoundState> = {}): RoundState => ({
  players: [
    { id: 'a', hand: hand('5D', '5S', '3H') },
    { id: 'b', hand: hand('KH', 'QD') },
  ],
  drawPile: hand('2C', '9C'),
  discardPile: hand('8C', '5H'),
  currentPlayerIndex: 0,
  status: 'active',
  rules: DEFAULT_RULES,
  result: null,
  ...overrides,
});

const run = (state: RoundState, action: GameAction) => applyAction(state, action, random);

const expectState = (state: RoundState, action: GameAction) => {
  const result = run(state, action);
  if (!result.ok) throw new Error(result.error);
  return result.state;
};

describe('deck and points', () => {
  it('has 52 unique cards, 13 per suit', () => {
    const deck = createDeck();
    expect(new Set(deck.map((c) => c.id)).size).toBe(52);
    for (const suit of ['H', 'D', 'C', 'S']) {
      expect(deck.filter((c) => c.suit === suit)).toHaveLength(13);
    }
  });

  it('scores ranks and hands', () => {
    expect(cardPoints('A')).toBe(1);
    expect(cardPoints('10')).toBe(10);
    expect(['J', 'Q', 'K'].map((r) => cardPoints(r as Rank))).toEqual([10, 10, 10]);
    expect(handTotal(hand('AH', '3S', '5D', '9C', 'KH'))).toBe(28);
  });
});

describe('createRound', () => {
  it.each([2, 3, 4, 5])('deals correctly for %i players', (count) => {
    const ids = ['a', 'b', 'c', 'd', 'e'].slice(0, count);
    const state = createRound(ids, random);

    expect(state.players.every((p) => p.hand.length === 5)).toBe(true);
    expect(state.discardPile).toHaveLength(1);
    expect(state.drawPile).toHaveLength(51 - 5 * count);

    const all = [...state.players.flatMap((p) => p.hand), ...state.drawPile, ...state.discardPile];
    expect(new Set(all.map((c) => c.id)).size).toBe(52);
  });

  it('rejects invalid player lists', () => {
    expect(() => createRound(['a'], random)).toThrow();
    expect(() => createRound(['a', 'b', 'c', 'd', 'e', 'f'], random)).toThrow();
    expect(() => createRound(['a', 'a'], random)).toThrow();
  });
});

describe('play', () => {
  it('discards several cards of the matching rank and passes the turn', () => {
    const next = expectState(makeState(), { type: 'play', playerId: 'a', cardIds: ['5D', '5S'] });
    expect(next.players[0].hand).toEqual(hand('3H'));
    expect(next.discardPile.slice(-2)).toEqual(hand('5D', '5S'));
    expect(next.currentPlayerIndex).toBe(1);
  });

  it('rejects the whole play if one rank is wrong, even with a matching suit', () => {
    const state = makeState();
    expect(run(state, { type: 'play', playerId: 'a', cardIds: ['5D', '3H'] })).toEqual({
      ok: false,
      error: 'rank_mismatch',
    });
    expect(state).toEqual(makeState());
  });

  it.each([
    [[], 'no_cards_selected'],
    [['5D', '5D'], 'duplicate_cards'],
    [['KH'], 'card_not_in_hand'],
  ])('rejects %j', (cardIds, error) => {
    expect(run(makeState(), { type: 'play', playerId: 'a', cardIds })).toEqual({ ok: false, error });
  });
});

describe('draw', () => {
  it('takes one card and passes, so it cannot be played this turn', () => {
    const next = expectState(makeState({ currentPlayerIndex: 1 }), { type: 'draw', playerId: 'b' });
    expect(next.players[1].hand).toEqual(hand('KH', 'QD', '2C'));
    expect(next.drawPile).toEqual(hand('9C'));
    expect(next.currentPlayerIndex).toBe(0);
    expect(run(next, { type: 'play', playerId: 'b', cardIds: ['2C'] })).toEqual({
      ok: false,
      error: 'not_your_turn',
    });
  });

  it('is rejected while holding a match, unless the rule allows it', () => {
    const action: GameAction = { type: 'draw', playerId: 'a' };
    expect(run(makeState(), action)).toEqual({ ok: false, error: 'has_matching_card' });

    const relaxed = makeState({ rules: { ...DEFAULT_RULES, allowDrawWithMatch: true } });
    expect(run(relaxed, action).ok).toBe(true);
  });

  it('reshuffles all but the top discard when the pile is empty', () => {
    const state = makeState({ currentPlayerIndex: 1, drawPile: [] });
    const next = expectState(state, { type: 'draw', playerId: 'b' });
    expect(next.discardPile).toEqual(hand('5H'));
    expect(next.players[1].hand).toContainEqual(card('8C'));
  });

  it('fails when there is nothing left to reshuffle', () => {
    const state = makeState({ currentPlayerIndex: 1, drawPile: [], discardPile: hand('5H') });
    expect(run(state, { type: 'draw', playerId: 'b' })).toEqual({ ok: false, error: 'draw_pile_empty' });
  });
});

describe('declare', () => {
  const players = (a: string[], b: string[], c: string[]) => [
    { id: 'a', hand: hand(...a) },
    { id: 'b', hand: hand(...b) },
    { id: 'c', hand: hand(...c) },
  ];

  it('lets the unique lowest declarer win', () => {
    const result = resolveDeclaration(players(['2H'], ['9H'], ['KH']), 'a');
    expect(result).toMatchObject({ outcome: 'correct', winnerId: 'a' });
    expect(result.handTotals).toEqual({ a: 2, b: 9, c: 10 });
  });

  it('gives the win to a lower player when the declarer is wrong', () => {
    const result = resolveDeclaration(players(['2H'], ['9H'], ['KH']), 'b');
    expect(result).toMatchObject({ outcome: 'incorrect', winnerId: 'a' });
  });

  it('names no winner on a tie', () => {
    const tied = players(['2H'], ['2D'], ['KH']);
    expect(resolveDeclaration(tied, 'a')).toMatchObject({ outcome: 'tie', winnerId: null });
    expect(resolveDeclaration(tied, 'c')).toMatchObject({ outcome: 'incorrect', winnerId: null });
  });

  it('ends the round and blocks further actions', () => {
    const done = expectState(makeState(), { type: 'declare', playerId: 'a' });
    expect(done.status).toBe('finished');
    expect(run(done, { type: 'draw', playerId: 'a' })).toEqual({ ok: false, error: 'round_finished' });
  });

  it('only allows the current player', () => {
    expect(run(makeState(), { type: 'declare', playerId: 'b' })).toEqual({ ok: false, error: 'not_your_turn' });
  });
});
