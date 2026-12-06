const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDXWT6wVbUdeLV9Wg6QrpOeSwEjOwF236c',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'login-77d69.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'login-77d69',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'login-77d69.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '356195634840',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:356195634840:web:9a1a5eda0464c2b0f80aed',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-C7S9N9P73E',
};

export function isFirebaseClientConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId
  );
}

function mapProviderId(providerId) {
  if (providerId === 'google.com') return 'google';
  if (providerId === 'github.com') return 'github';
  if (providerId === 'password') return 'local';
  return providerId || 'firebase';
}

export function mapFirebaseUser(firebaseUser) {
  const email = firebaseUser.email || `${firebaseUser.uid}@users.noreply.github.com`;
  const providerId = firebaseUser.providerData[0]?.providerId;
  return {
    userId: firebaseUser.uid,
    fullName: firebaseUser.displayName || email.split('@')[0],
    email,
    authProvider: mapProviderId(providerId),
    createdAt: firebaseUser.metadata.creationTime || new Date().toISOString(),
    loginAt: firebaseUser.metadata.lastSignInTime || new Date().toISOString(),
  };
}

function mapFirebaseError(err) {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String(err.code)
      : '';

  const currentHost =
    typeof window !== 'undefined' ? window.location.hostname : 'this domain';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return new Error('Invalid email or password.');
    case 'auth/email-already-in-use':
      return new Error('An account with this email address already exists.');
    case 'auth/weak-password':
      return new Error('Password is too weak. Please use at least 8 characters.');
    case 'auth/invalid-email':
      return new Error('Please enter a valid email address.');
    case 'auth/too-many-requests':
      return new Error('Too many attempts. Please wait a moment and try again.');
    case 'auth/account-exists-with-different-credential':
      return new Error(
        'An account already exists with the same email using a different sign-in provider.'
      );
    case 'auth/popup-closed-by-user':
      return new Error('Sign-in popup was closed before completing.');
    case 'auth/popup-blocked':
      return new Error('Popup was blocked by your mobile browser. Redirecting to sign in...');
    case 'auth/operation-not-allowed':
      return new Error(
        'This sign-in provider is not enabled in Firebase Console → Authentication → Sign-in method.'
      );
    case 'auth/unauthorized-domain':
      return new Error(
        `Domain "${currentHost}" is not authorized in Firebase Console. Add "${currentHost}" under Authentication → Settings → Authorized domains.`
      );
    case 'auth/network-request-failed':
      return new Error('Network error while connecting to Firebase Authentication.');
    default:
      return err instanceof Error ? err : new Error('Authentication failed.');
  }
}

async function getFirebaseAuthMod() {
  const [appMod, authMod] = await Promise.all([
    import('firebase/app'),
    import('firebase/auth'),
  ]);

  const app =
    appMod.getApps().length > 0
      ? appMod.getApps()[0]
      : appMod.initializeApp(firebaseConfig);
  const auth = authMod.getAuth(app);

  return { auth, authMod };
}

function assertConfigured() {
  if (!isFirebaseClientConfigured()) {
    throw new Error(
      'Firebase is not configured yet. Set VITE_FIREBASE_* variables in .env or Vercel Environment Variables.'
    );
  }
}

export async function signInWithEmailFirebase(email, password, rememberMe = true) {
  assertConfigured();
  const { auth, authMod } = await getFirebaseAuthMod();
  try {
    await authMod.setPersistence(
      auth,
      rememberMe ? authMod.browserLocalPersistence : authMod.browserSessionPersistence
    );
    const cred = await authMod.signInWithEmailAndPassword(auth, email.trim(), password);
    return mapFirebaseUser(cred.user);
  } catch (err) {
    throw mapFirebaseError(err);
  }
}

export async function registerWithEmailFirebase(fullName, email, password) {
  assertConfigured();
  const { auth, authMod } = await getFirebaseAuthMod();
  try {
    const cred = await authMod.createUserWithEmailAndPassword(auth, email.trim(), password);
    await authMod.updateProfile(cred.user, { displayName: fullName.trim() });
    await authMod.sendEmailVerification(cred.user).catch(() => {});
    await authMod.signOut(auth);
  } catch (err) {
    throw mapFirebaseError(err);
  }
}

export async function sendFirebasePasswordReset(email) {
  assertConfigured();
  const { auth, authMod } = await getFirebaseAuthMod();
  try {
    await authMod.sendPasswordResetEmail(auth, email.trim());
  } catch (err) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String(err.code)
        : '';
    if (code === 'auth/user-not-found') {
      return;
    }
    throw mapFirebaseError(err);
  }
}

async function signInWithOAuthProvider(providerName) {
  assertConfigured();
  const { auth, authMod } = await getFirebaseAuthMod();
  const provider =
    providerName === 'google'
      ? new authMod.GoogleAuthProvider()
      : new authMod.GithubAuthProvider();

  if (providerName === 'google') {
    provider.setCustomParameters({
      prompt: 'select_account',
    });
  }

  try {
    const result = await authMod.signInWithPopup(auth, provider);
    return mapFirebaseUser(result.user);
  } catch (err) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String(err.code)
        : '';

    if (
      code === 'auth/popup-blocked' ||
      code === 'auth/operation-not-supported-in-this-environment'
    ) {
      await authMod.signInWithRedirect(auth, provider);
      return new Promise(() => {});
    }

    throw mapFirebaseError(err);
  }
}

export function signInWithGooglePopup() {
  return signInWithOAuthProvider('google');
}

export function signInWithGithubPopup() {
  return signInWithOAuthProvider('github');
}

export async function consumeGoogleRedirectResult() {
  if (!isFirebaseClientConfigured()) return null;
  try {
    const { auth, authMod } = await getFirebaseAuthMod();
    const result = await authMod.getRedirectResult(auth);
    if (!result?.user) return null;
    return mapFirebaseUser(result.user);
  } catch (err) {
    throw mapFirebaseError(err);
  }
}

export async function signOutFirebase() {
  if (!isFirebaseClientConfigured()) return;
  try {
    const { auth, authMod } = await getFirebaseAuthMod();
    await authMod.signOut(auth);
  } catch {
    // Ignore client signOut errors
  }
}

export function subscribeFirebaseAuthState(onAuthChange) {
  if (!isFirebaseClientConfigured()) {
    onAuthChange(null);
    return () => {};
  }

  let unsubscribed = false;
  let innerUnsub = null;

  void getFirebaseAuthMod()
    .then(({ auth, authMod }) => {
      if (unsubscribed) return;
      innerUnsub = authMod.onAuthStateChanged(auth, (firebaseUser) => {
        if (unsubscribed) return;
        onAuthChange(firebaseUser ? mapFirebaseUser(firebaseUser) : null);
      });
    })
    .catch(() => {
      if (!unsubscribed) onAuthChange(null);
    });

  return () => {
    unsubscribed = true;
    innerUnsub?.();
  };
}
