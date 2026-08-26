import { Linking } from 'react-native';
import { startLogin } from './authService';
import { identityProviderConfig } from '@/shared/api/config';

/**
 * Opens the centrally approved identity-provider handoff. The actual provider URL is
 * supplied by deployment configuration; no identity vendor is embedded in the client.
 */
export const beginSignInRedirect = async (): Promise<void> => {
  try { await startLogin(); return; } catch { /* use configured URL fallback below */ }
  const signInUrl = identityProviderConfig.signInUrl;
  if (!signInUrl || !/^https:\/\//i.test(signInUrl)) return;
  const supported = await Linking.canOpenURL(signInUrl);
  if (supported) await Linking.openURL(signInUrl);
};
