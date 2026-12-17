import { useEffect, useState } from 'react';
import { Clapperboard, Loader2 } from 'lucide-react';
import {
  GoogleAuthProvider,
  getAuth,
  getRedirectResult,
  signInWithPopup,
  signInWithRedirect,
} from 'firebase/auth';
import { firebaseApp } from '../lib/firebase';

const STORAGE_KEY = 'marza_desktop_oauth_ctx';

interface OAuthCtx {
  state: string;
  port: number;
}

export function DesktopAuthBridge() {
  const params = new URLSearchParams(window.location.search);
  const urlState = (params.get('state') || '').trim();
  const rawPort = Number(params.get('port') || 3456);
  const urlPort = Number.isFinite(rawPort) && rawPort >= 1024 && rawPort <= 65535 ? rawPort : 3456;

  const [status, setStatus] = useState<'ready' | 'loading' | 'done' | 'error'>('loading');
  const [error, setError] = useState('');

  const completeToDesktop = (ctx: OAuthCtx, idToken: string) => {
    try { sessionStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setStatus('done');
    window.location.href = `http://127.0.0.1:${ctx.port}/api/auth/done?state=${encodeURIComponent(ctx.state)}&idToken=${encodeURIComponent(idToken)}`;
  };

  useEffect(() => {
    let cancelled = false;
    async function init() {
      const auth = getAuth(firebaseApp);

      // 1. Check if returning from Google redirect sign-in
      try {
        const redirectRes = await getRedirectResult(auth);
        if (redirectRes) {
          const cred = GoogleAuthProvider.credentialFromResult(redirectRes);
          const idToken = cred?.idToken || '';
          let ctx: OAuthCtx = { state: urlState, port: urlPort };
          try {
            const saved = sessionStorage.getItem(STORAGE_KEY);
            if (saved) ctx = JSON.parse(saved) as OAuthCtx;
          } catch { /* ignore */ }
          if (idToken && ctx.state) {
            completeToDesktop(ctx, idToken);
            return;
          }
        }
      } catch (err) {
        if (!cancelled) {
          setStatus('error');
          setError((err as { message?: string })?.message || 'Google sign-in failed.');
        }
        return;
      }

      if (!urlState) {
        if (!cancelled) {
          setStatus('ready');
          setError('Open Google sign-in from the Marza Stream desktop app.');
        }
        return;
      }

      // 2. Store state & immediately redirect same tab to Google account picker (zero popups!)
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ state: urlState, port: urlPort }));
      } catch { /* ignore */ }

      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      try {
        await signInWithRedirect(auth, provider);
      } catch {
        if (!cancelled) setStatus('ready');
      }
    }

    void init();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleManualPopup = async () => {
    let ctx: OAuthCtx = { state: urlState, port: urlPort };
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved && !ctx.state) ctx = JSON.parse(saved) as OAuthCtx;
    } catch { /* ignore */ }
    if (!ctx.state) return;

    setStatus('loading');
    setError('');
    try {
      const auth = getAuth(firebaseApp);
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const res = await signInWithPopup(auth, provider);
      const idToken = GoogleAuthProvider.credentialFromResult(res)?.idToken || '';
      if (!idToken) throw new Error('Could not retrieve Google sign-in token.');
      completeToDesktop(ctx, idToken);
    } catch (err) {
      setStatus('error');
      setError((err as { message?: string })?.message || 'Google sign-in was cancelled.');
    }
  };

  return (
    <main className="bridge-shell">
      <div className="bridge-card">
        <div className="brand-mark bridge-mark" aria-hidden="true">
          <Clapperboard size={20} strokeWidth={2} />
        </div>
        <h1>Sign in to Marza Stream</h1>
        <p className="bridge-desc">
          {status === 'done'
            ? 'Signed in! Returning you to Marza Stream...'
            : status === 'loading'
              ? 'Redirecting to Google account selection...'
              : 'Continue with your Google account to sync your Watch History, Favorites, and Settings.'}
        </p>

        {error && <p className="bridge-err">{error}</p>}

        {status !== 'done' && (
          <button
            type="button"
            className="btn btn--primary bridge-btn"
            onClick={() => void handleManualPopup()}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={16} className="bridge-spin" aria-hidden="true" />
                <span>Connecting to Google...</span>
              </>
            ) : (
              <span>Continue with Google</span>
            )}
          </button>
        )}
      </div>
    </main>
  );
}
