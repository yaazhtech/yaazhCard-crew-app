import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomButton from '../../components/CustomButton';
import PlayingCard, { cardLabel } from '../../components/cards/PlayingCard';
import ActionBar from '../../components/game-table/ActionBar';
import HandRow from '../../components/game-table/HandRow';
import PassDeviceCover from '../../components/game-table/PassDeviceCover';
import PlayerSeat from '../../components/game-table/PlayerSeat';
import TableCenter from '../../components/game-table/TableCenter';
import { hasPlayableCard } from '../../features/game/engine/rules';
import { useOfflineGame } from '../../features/game/offline/OfflineGameContext';
import type { Card, GameError } from '../../types/game';

const ERRORS: Partial<Record<GameError, string>> = {
  rank_mismatch: 'Those cards do not match the top card.',
  has_matching_card: 'You have a matching card, so you cannot draw.',
  draw_pile_empty: 'No cards are left to draw. Play or declare.',
};

export default function OfflineGameScreen() {
  const router = useRouter();
  const { round, names, act } = useOfflineGame();
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [drawn, setDrawn] = useState<Card | null>(null);
  const [lastMove, setLastMove] = useState('');
  const [error, setError] = useState('');

  if (!round) return <Redirect href="/game/offline-setup" />;

  const player = round.players[round.currentPlayerIndex];
  const top = round.discardPile[round.discardPile.length - 1];

  const endTurn = (message: string) => {
    setLastMove(message);
    setRevealed(false);
    setSelected([]);
    setDrawn(null);
    setError('');
  };

  const showError = (code: GameError) => setError(ERRORS[code] ?? 'That move is not allowed.');

  const play = () => {
    const cards = player.hand.filter((card) => selected.includes(card.id));
    const result = act({ type: 'play', playerId: player.id, cardIds: selected });
    if (!result.ok) return showError(result.error);
    endTurn(`${names[player.id]} played ${cards.map(cardLabel).join(' ')}`);
  };

  const draw = () => {
    const seat = round.currentPlayerIndex;
    const result = act({ type: 'draw', playerId: player.id });
    if (!result.ok) return showError(result.error);
    // Show the new card to the player before handing over
    const hand = result.state.players[seat].hand;
    setDrawn(hand[hand.length - 1]);
  };

  const declare = () => {
    const result = act({ type: 'declare', playerId: player.id });
    if (!result.ok) showError(result.error);
  };

  if (round.result) {
    const { declarerId, winnerId, outcome, handTotals, lowestPlayerIds } = round.result;
    const headline = winnerId
      ? `${names[winnerId]} wins the round`
      : `Tie: ${lowestPlayerIds.map((id) => names[id]).join(' and ')}`;

    return (
      <SafeAreaView edges={['bottom']} className="flex-1 bg-game-background">
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <View style={{ width: '100%', maxWidth: 480, alignSelf: 'center' }}>
            <Text className="text-game-gold text-2xl font-extrabold text-center">{headline}</Text>
            <Text className="text-game-muted text-center mt-2 mb-6">
              {names[declarerId]} declared
              {outcome === 'incorrect' ? ' but did not have the lowest total.' : '.'}
            </Text>

            {round.players.map((p) => (
              <View key={p.id} className="bg-game-surface rounded-2xl p-4 mb-3">
                <Text className="text-white font-bold mb-3">
                  {names[p.id]}: {handTotals[p.id]} points
                </Text>
                <View className="flex-row flex-wrap" style={{ gap: 8 }}>
                  {p.hand.map((card) => (
                    <PlayingCard key={card.id} card={card} />
                  ))}
                </View>
              </View>
            ))}

            <CustomButton title="New game" onPress={() => router.replace('/game/offline-setup')} />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Checked before the cover, because the turn has already passed in the engine
  if (drawn) {
    return (
      <SafeAreaView edges={['bottom']} className="flex-1 bg-game-background items-center justify-center px-6">
        <Text className="text-white text-lg mb-6">You drew</Text>
        <PlayingCard card={drawn} />
        <View className="w-full max-w-md mt-8">
          <CustomButton
            title="Done"
            onPress={() => {
              // The previous player is the one who drew
              const count = round.players.length;
              const previous = round.players[(round.currentPlayerIndex + count - 1) % count];
              endTurn(`${names[previous.id]} drew a card`);
            }}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (!revealed) {
    return (
      <PassDeviceCover name={names[player.id]} lastMove={lastMove} onReveal={() => setRevealed(true)} />
    );
  }

  return (
    <SafeAreaView edges={['bottom']} className="flex-1 bg-game-background">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={{ width: '100%', maxWidth: 480, alignSelf: 'center' }}>
          <View className="flex-row flex-wrap justify-center mb-4" style={{ gap: 8 }}>
            {round.players.map((p) => (
              <PlayerSeat key={p.id} name={names[p.id]} cardCount={p.hand.length} active={p.id === player.id} />
            ))}
          </View>

          <TableCenter top={top} drawCount={round.drawPile.length} />

          <Text className="text-game-gold text-center font-bold">{names[player.id]}'s hand</Text>
          <HandRow
            hand={player.hand}
            top={top}
            selected={selected}
            onToggle={(id) =>
              setSelected(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id])
            }
          />

          {error ? <Text className="text-red-400 text-center mb-3">{error}</Text> : null}

          <ActionBar
            selectedCount={selected.length}
            canDraw={round.rules.allowDrawWithMatch || !hasPlayableCard(player.hand, top)}
            onPlay={play}
            onDraw={draw}
            onDeclare={declare}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
