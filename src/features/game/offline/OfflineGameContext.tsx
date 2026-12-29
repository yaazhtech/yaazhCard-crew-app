// State for a pass-and-play game on one device. Nothing here uses the server.
import { createContext, ReactNode, useContext, useState } from 'react';

import type { ActionResult, GameAction, RoundState } from '../../../types/game';
import { applyAction, createRound } from '../engine/engine';
import { secureRandomInt } from '../engine/random';

type OfflineGameContextValue = {
  round: RoundState | null;
  // player ID -> display name
  names: Record<string, string>;
  // Pass null as startingIndex to pick the starter at random
  startGame: (playerNames: string[], startingIndex: number | null) => void;
  act: (action: GameAction) => ActionResult;
};

const OfflineGameContext = createContext<OfflineGameContextValue | null>(null);

export function OfflineGameProvider({ children }: { children: ReactNode }) {
  const [round, setRound] = useState<RoundState | null>(null);
  const [names, setNames] = useState<Record<string, string>>({});

  const startGame = (playerNames: string[], startingIndex: number | null) => {
    const ids = playerNames.map((_, i) => `p${i + 1}`);
    const startingPlayerIndex = startingIndex ?? secureRandomInt(ids.length);

    setRound(createRound(ids, secureRandomInt, { startingPlayerIndex }));
    setNames(Object.fromEntries(ids.map((id, i) => [id, playerNames[i]])));
  };

  const act = (action: GameAction): ActionResult => {
    if (!round) return { ok: false, error: 'round_finished' };
    const result = applyAction(round, action, secureRandomInt);
    if (result.ok) setRound(result.state);
    return result;
  };

  return (
    <OfflineGameContext.Provider value={{ round, names, startGame, act }}>
      {children}
    </OfflineGameContext.Provider>
  );
}

export function useOfflineGame() {
  const context = useContext(OfflineGameContext);
  if (!context) throw new Error('useOfflineGame must be used inside OfflineGameProvider');
  return context;
}
