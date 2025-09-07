'use client';
import { MiniKitProvider } from '@worldcoin/minikit-react';

export function WithMiniKit({ children }: { children: React.ReactNode }) {
  const appId = process.env.NEXT_PUBLIC_WORLD_APP_ID || '';
  return (
    <MiniKitProvider config={{ app_id: appId }}>
      {children}
    </MiniKitProvider>
  );
}
