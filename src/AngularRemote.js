// src/AngularRemote.js
import React, { useEffect } from 'react';

export default function AngularRemote() {
  useEffect(() => {
    let cancelled = false;

    async function loadRemote() {
      try {
        // This import will be resolved by Module Federation:
        // 'angularRemote' -> http://localhost:4200/remoteEntry.js
        const remoteModule = await import('angularRemote/MfeEntry');

        if (!cancelled && remoteModule?.mountAngular) {
          await remoteModule.mountAngular();
        }
      } catch (err) {
        console.error('Error loading Angular remote', err);
      }
    }

    loadRemote();

    return () => {
      // We don't have an explicit unmount from Angular side yet
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <h2>Angular Micro Frontend (Module Federation)</h2>
      <p>
        This Angular app is loaded via Module Federation and mounted into this React page.
      </p>

      {/* Angular AppComponent uses selector: 'app-root' */}
      <div
        style={{
          border: '1px solid #ccc',
          marginTop: '1rem',
          padding: '1rem',
          minHeight: '60vh',
        }}
      >
        <app-root></app-root>
      </div>
    </div>
  );
}
