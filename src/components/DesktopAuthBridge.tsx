import { useEffect, useState } from 'react';
import { Clapperboard, Loader2 } from 'lucide-react';
import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';
import { firebaseApp } from '../lib/firebase';

export function DesktopAuthBridge() {
  const params = new URLSearchParams(window.location.search);
  const state = (params.get('state') || '').trim();
  const rawPort = Number(params.get('port') || 3456);
  const port = Number.isFinite(rawPort) && rawPort >= 1024 && rawPort <= 65535 ? rawPort : 3456;

  const [status, setStatus] = useState<'ready' | 'loading' | 'done' | 'error'>('ready');
  const [error, setError] = useState('');

  const startGoogle = async () => {
    if (!state) {
      setStatus('error');
      setError('Missing desktop sign-in session. Please click Continue with Google inside Marza Stream.');
      return;
    }
    setStatus('loading');
    setError('');
    try {
      const auth = getAuth(firebaseApp);
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      const cred = GoogleAuthProvider.credentialFromResult(result);
      const idToken = cred?.idToken || '';
      if (!idToken) {
        throw new Error('Could not retrieve Google sign-in token.');
      }
      setStatus('done');
      window.location.href = `http://127.0.0.1:${port}/api/auth/done?state=${encodeURIComponent(state)}&idToken=${encodeURIComponent(idToken)}`;
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      setStatus('error');
      if (code.includes('popup-blocked')) {
        setError('Browser blocked the automatic popup — click the button below to continue with Google.');
      } else if (code.includes('popup-closed-by-user')) {
        setError('Google sign-in popup was closed. Click below to try again.');
      } else {
        setError((err as { message?: string })?.message || 'Sign-in failed. Please try again.');
      }
    }
  };

  useEffect(() => {
    if (state) {
      void startGoogle();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="bridge-shell">
      <div className="bridge-card">
        <div className="brand-mark bridge-mark" aria-hidden="true">
          <Clapperboard size={20} strokeWidth={2} />
        </div>
        <h1>Sign in to Marza Stream</h1>
        <p className="bridge-desc">
          {status === 'done'
            ? 'Signed in! Returning you to the Marza Stream desktop app...'
            : 'Continue with your Google account to sync your Watch History, Favorites, and Settings.'}
        </p>

        {error && <p className="bridge-err">{error}</p>}

        {status !== 'done' && (
          <button
            type="button"
            className="btn btn--primary bridge-btn"
            onClick={() => void startGoogle()}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={16} className="bridge-spin" aria-hidden="true" />
                <span>Signing in with Google...</span>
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
