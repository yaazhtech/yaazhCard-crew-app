
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SECTIONS = [
  {
    title: 'Game Setup',
    icon: 'cards-playing-outline',
    color: '#D6AD55',
    lines: [
      '2 to 5 players share one standard 52-card deck with no jokers.',
      'Each player receives 5 cards.',
      'Place the remaining cards in the draw pile and reveal one card to start the discard pile.',
    ],
  },
  {
    title: 'Card Points',
    icon: 'calculator-variant-outline',
    color: '#D6AD55',
    lines: [
      'Ace (A) = 1 point',
      'Cards 2 to 10 = Their face value',
      'Jack (J), Queen (Q) and King (K) = 10 points each',
    ],
  },
  {
    title: 'Your Turn',
    icon: 'cards-outline',
    color: '#D6AD55',
    lines: [
      'Play one or more cards with the same rank as the top discard. Suit does not matter.',
      'If you have no matching card, draw one card. Your turn ends immediately.',
      'If the draw pile runs out, reshuffle the discarded cards beneath the top card to create a new draw pile.',
    ],
  },
  {
    title: 'Declare & Win',
    icon: 'trophy-outline',
    color: '#D6AD55',
    lines: [
      'On your turn, declare when you believe your hand has the lowest total points.',
      'After declaring, all players reveal their cards.',
      'The player with the lowest hand total wins the round.',
      'If another player has a lower total than the declarer, the declarer scores 0 for that round.',
    ],
  },
];

function RuleCard({
  title,
  icon,
  lines,
}: {
  title: string;
  icon: string;
  lines: string[];
}) {
  return (
    <View className="bg-game-surface rounded-3xl border border-game-gold/20 p-5 mb-5">

      <View className="flex-row items-center mb-4">
        <View className="w-12 h-12 rounded-2xl bg-game-gold/10 items-center justify-center mr-3">
          <MaterialCommunityIcons
            name={icon as any}
            size={26}
            color="#D6AD55"
          />
        </View>

        <Text className="text-white text-lg font-bold">
          {title}
        </Text>
      </View>

      {lines.map((line, index) => (
        <View key={index} className="flex-row mb-3">
          <View className="w-6 h-6 rounded-full bg-game-gold/10 items-center justify-center mr-3 mt-0.5">
            <Text className="text-game-gold text-xs font-bold">
              {index + 1}
            </Text>
          </View>

          <Text className="text-white/85 text-sm leading-6 flex-1">
            {line}
          </Text>
        </View>
      ))}
    </View>
  );
}

export default function RulesScreen() {
  return (
    <SafeAreaView
      edges={['bottom']}
      className="flex-1 bg-game-background"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 35,
        }}
      >
        <View className="w-full max-w-xl self-center">

          {/* Intro */}
          <View className="mb-7">
            <Text className="text-game-gold text-xs font-bold tracking-[3px]">
              LEARN THE GAME
            </Text>

            <Text className="text-white text-3xl font-extrabold mt-2">
              How to Play
            </Text>

            <Text className="text-game-muted text-sm leading-6 mt-2">
              Learn the rules, understand the cards, and get ready to
              challenge your friends.
            </Text>
          </View>

          {/* Game Overview */}
          <View className="bg-game-surface rounded-3xl p-5 border border-game-gold/40 mb-7">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-game-gold text-xs tracking-widest font-bold">
                  GAME OVERVIEW
                </Text>

                <Text className="text-white text-xl font-bold mt-2">
                  Think Smart. Play Smart.
                </Text>
              </View>

              <MaterialCommunityIcons
                name="cards-playing-outline"
                size={42}
                color="#D6AD55"
              />
            </View>

            <View className="flex-row mt-5 pt-4 border-t border-white/10">
              <View className="flex-1">
                <Text className="text-game-gold text-2xl font-bold">2–5</Text>
                <Text className="text-game-muted text-xs mt-1">Players</Text>
              </View>

              <View className="flex-1">
                <Text className="text-game-gold text-2xl font-bold">52</Text>
                <Text className="text-game-muted text-xs mt-1">Cards</Text>
              </View>

              <View className="flex-1">
                <Text className="text-game-gold text-2xl font-bold">5</Text>
                <Text className="text-game-muted text-xs mt-1">Cards Each</Text>
              </View>
            </View>
          </View>

          {/* Rule Sections */}
          {SECTIONS.map((section) => (
            <RuleCard
              key={section.title}
              title={section.title}
              icon={section.icon}
              lines={section.lines}
            />
          ))}

          {/* Pending Rules */}
          <View className="bg-game-gold/5 rounded-3xl border border-game-gold/30 p-5 mb-6">
            <View className="flex-row items-center mb-3">
              <Ionicons
                name="time-outline"
                size={24}
                color="#D6AD55"
              />

              <Text className="text-game-gold text-lg font-bold ml-3">
                Coming Soon
              </Text>
            </View>

            <Text className="text-white/80 text-sm leading-6">
              The following tournament rules are still being finalized:
            </Text>

            <View className="mt-3">
              <Text className="text-white text-sm mb-2">
                • How tied hand totals are handled.
              </Text>

              <Text className="text-white text-sm">
                • Five-round tournament and cumulative scoring.
              </Text>
            </View>
          </View>

          {/* Footer */}
          <View className="items-center pt-3">
            <Text className="text-game-gold text-xs tracking-[4px] font-bold">
              YAAZH CARD CREW
            </Text>

            <Text className="text-game-muted text-xs mt-2">
              Master the rules. Own the game.
            </Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
