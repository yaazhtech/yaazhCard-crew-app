// Secure randomness for offline shuffling. Kept apart from deck.ts so the
// engine has no native dependencies and tests can supply their own numbers.
import * as Crypto from 'expo-crypto';

import type { RandomInt } from './deck';

export const secureRandomInt: RandomInt = (maxExclusive) => {
  // Discard values that would make some results more likely than others
  const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
  const buffer = new Uint32Array(1);
  do {
    Crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % maxExclusive;
};
