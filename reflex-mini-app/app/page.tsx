'use client';

import { WithMiniKit } from '@/lib/minikit';
import Game from '@/components/Game';

export default function Page() {
  return (
    <WithMiniKit>
      <Game />
    </WithMiniKit>
  );
}
