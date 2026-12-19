import { useState } from 'react';
import { Check, Clapperboard, Loader2 } from 'lucide-react';
import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';
import { firebaseApp } from '../lib/firebase';

export function DesktopAuthBridge() {
  const params = new URLSearchParams(window.location.search);
  const state = (params.get('state') || '').trim();
  const [status, setStatus] = useState<'ready' | 'loading' | 'done' | 'error'>('ready');
  const [error, setError] = useState('');
  const [signedEmail, setSignedEmail] = useState('');

  // IMPORTANT: Always trigger signInWithPopup directly from a user click.
  // Never auto-call signInWithRedirect on mount — Chrome storage partitioning
  // and stripped query strings cause an infinite sign-up loop.
  const handleGoogleSignIn = async () => {
    if (!/^[a-f0-9]{32}$/.test(state)) {
      setStatus('error');
      setError('Missing desktop session. Open Google Sign-In directly from the Marza Stream app.');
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
        throw new Error('Google did not return an ID token. Please try again.');
      }

      const response = await fetch('http://127.0.0.1:3456/api/auth/done', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state, idToken }), redirect: 'error',
        cache: 'no-store', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || !(await response.json()).ok) {
        throw new Error('Session expired. Start again from the updated desktop app.');
      }
      setSignedEmail(result.user.email || result.user.displayName || '');
      setStatus('done');
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      setStatus('error');
      if (code.includes('popup-closed-by-user')) {
        setError('Google sign-in popup was closed before completing.');
      } else if (code.includes('popup-blocked')) {
        setError('Please allow popups for this site and click Continue with Google again.');
      } else if (code.includes('unauthorized-domain')) {
        setError('Domain is not authorized in Firebase Authentication settings.');
      } else {
        setError((err as { message?: string })?.message || 'Google sign-in failed. Please try again.');
      }
    }
  };

  return (
    <main className="bridge-shell">
      <div className="bridge-card">
        <div className="brand-mark bridge-mark" aria-hidden="true">
          <Clapperboard size={20} strokeWidth={2} />
        </div>
        <h1>
          {status === 'done' ? 'Signed in!' : 'Sign in to Marza Stream'}
        </h1>
        <p className="bridge-desc">
          {status === 'done'
            ? `Sent ${signedEmail || 'your account'} back to Marza Stream desktop app. You can close this tab.`
            : !state
              ? 'Please click "Continue with Google in Browser" inside the Marza Stream desktop app to start signing in.'
              : 'Click the button below to choose your Google account. You will be returned to Marza Stream automatically.'}
        </p>

        {error && <p className="bridge-err">{error}</p>}

        {status === 'done' ? (
          <button type="button" onClick={() => window.close()} className="btn btn--primary bridge-btn">
            <Check size={16} aria-hidden="true" />
            <span>Close this tab</span>
          </button>
        ) : state ? (
          <button
            type="button"
            className="btn btn--primary bridge-btn"
            onClick={() => void handleGoogleSignIn()}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={16} className="bridge-spin" aria-hidden="true" />
                <span>Waiting for Google...</span>
              </>
            ) : (
              <span>Continue with Google</span>
            )}
          </button>
        ) : null}
      </div>
    </main>
  );
}
