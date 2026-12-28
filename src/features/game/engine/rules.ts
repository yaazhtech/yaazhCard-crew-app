// Pure rule checks. No state changes here.
import type { Card, Player, Rank, RoundResult } from '../../../types/game';

export const cardPoints = (rank: Rank): number => {
  if (rank === 'A') return 1;
  if (rank === 'J' || rank === 'Q' || rank === 'K') return 10;
  return Number(rank);
};

export const handTotal = (hand: Card[]): number =>
  hand.reduce((total, card) => total + cardPoints(card.rank), 0);

// Rank only: the suit is ignored
export const isPlayable = (card: Card, top: Card): boolean => card.rank === top.rank;

export const hasPlayableCard = (hand: Card[], top: Card): boolean =>
  hand.some((card) => isPlayable(card, top));

export function resolveDeclaration(players: Player[], declarerId: string): RoundResult {
  const handTotals = Object.fromEntries(players.map((p) => [p.id, handTotal(p.hand)]));
  const lowest = Math.min(...Object.values(handTotals));
  const lowestPlayerIds = players.filter((p) => handTotals[p.id] === lowest).map((p) => p.id);
  const uniqueWinner = lowestPlayerIds.length === 1 ? lowestPlayerIds[0] : null;

  const outcome = !lowestPlayerIds.includes(declarerId)
    ? 'incorrect'
    : uniqueWinner
      ? 'correct'
      : 'tie';

  return { declarerId, handTotals, lowestPlayerIds, winnerId: uniqueWinner, outcome };
}
