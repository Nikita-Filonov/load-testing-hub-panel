import { type PropsWithChildren, useEffect, useState } from 'react';
import { type Config, SettingsManager } from '@/shared/config/Config';
import { requestJSON } from '@/shared/api/http/HTTPClient';
import { SuspenseBackdropView } from '@/shared/ui/views/SuspenseBackdropView';

export function ConfigProvider({ children }: PropsWithChildren) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    requestJSON<Partial<Config>>('', 'GET', { url: '/config', signal: controller.signal })
      .catch(() => null)
      .then((config) => {
        if (controller.signal.aborted) return;
        SettingsManager.setup(config);
        setReady(true);
      });
    return () => controller.abort();
  }, []);
  return ready ? children : <SuspenseBackdropView />;
}
