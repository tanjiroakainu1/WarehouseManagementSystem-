import { useEffect, useState } from 'react';
import { useWmsStore } from '@/store/useWmsStore';
import { STORAGE_KEY } from '@/lib/selectors';
import { DeveloperCredit } from '@/components/DeveloperCredit';

export function AppBootstrap({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(() => useWmsStore.persist.hasHydrated());

  useEffect(() => {
    const unsub = useWmsStore.persist.onFinishHydration(() => setReady(true));
    if (!useWmsStore.persist.hasHydrated()) {
      void useWmsStore.persist.rehydrate();
    }
    return unsub;
  }, []);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key?.startsWith(`${STORAGE_KEY}-backup-`)) {
        void useWmsStore.persist.rehydrate();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  if (!ready) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-orange-950 via-orange-900 to-orange-600 text-white">
        <div className="mb-4 flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-lg font-extrabold shadow-lg">PF</div>
        <p className="text-sm text-orange-100">Loading warehouse data…</p>
        <DeveloperCredit variant="splash" />
      </div>
    );
  }

  return <>{children}</>;
}
