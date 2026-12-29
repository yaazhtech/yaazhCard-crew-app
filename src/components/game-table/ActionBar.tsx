import { useState } from 'react';
import { View } from 'react-native';

import CustomButton from '../CustomButton';

type Props = {
  selectedCount: number;
  canDraw: boolean;
  onPlay: () => void;
  onDraw: () => void;
  onDeclare: () => void;
};

export default function ActionBar({ selectedCount, canDraw, onPlay, onDraw, onDeclare }: Props) {
  // Declaring ends the round, so it takes a second tap
  const [confirming, setConfirming] = useState(false);

  return (
    <View style={{ gap: 12 }}>
      <CustomButton
        title={selectedCount > 0 ? `Play ${selectedCount} ${selectedCount === 1 ? 'card' : 'cards'}` : 'Play'}
        disabled={selectedCount === 0}
        onPress={onPlay}
      />
      <CustomButton title="Draw card" variant="outline" disabled={!canDraw} onPress={onDraw} />
      <CustomButton
        title={confirming ? 'Tap again to declare' : 'Declare'}
        variant="outline"
        onPress={() => (confirming ? onDeclare() : setConfirming(true))}
      />
      {confirming ? (
        <CustomButton title="Cancel" variant="outline" onPress={() => setConfirming(false)} />
      ) : null}
    </View>
  );
}
