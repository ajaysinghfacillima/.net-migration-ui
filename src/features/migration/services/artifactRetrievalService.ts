export interface ArtifactRetrievalAdapter {
  open(reference: string, context: { executionId: string; artifactId: string }): Promise<boolean>;
}
let adapter: ArtifactRetrievalAdapter | null = null;
export const setArtifactRetrievalAdapter = (next: ArtifactRetrievalAdapter | null): void => { adapter = next; };
export const openArtifactReference = async (reference: string, context: { executionId: string; artifactId: string }): Promise<boolean> => {
  if (!adapter || !reference || /[\r\n]/.test(reference) || !isValidUuid(context.executionId) || !context.artifactId.trim()) return false;
  try {
    const parsed = new URL(reference, artifactRetrievalHost || undefined);
    const allowedScheme = parsed.protocol === 'https:' || (parsed.protocol === 'migrationtool:' && parsed.hostname === 'artifact');
    const allowedHost = parsed.protocol === 'migrationtool:'
      ? parsed.hostname === 'artifact'
      : Boolean(artifactRetrievalHost) && parsed.host === new URL(artifactRetrievalHost).host;
    const hasUnsafeUrlData = Boolean(parsed.username || parsed.password || /[\r\n]/.test(parsed.toString()));
    if (!allowedScheme || !allowedHost || hasUnsafeUrlData || (parsed.protocol === 'https:' && isPrivateNetworkHost(parsed.hostname))) return false;
  } catch { return false; }
  return adapter.open(reference, context);
};
import { artifactRetrievalHost } from '@/shared/api/config';
import { isValidUuid } from '@/shared/utils/validators';

const isPrivateNetworkHost = (hostname: string): boolean => {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (host === 'localhost' || host.endsWith('.local') || host === '::1' || host === '0.0.0.0' || host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80:')) return true;
  const octets = host.split('.').map(Number);
  if (octets.length !== 4 || octets.some((octet) => !Number.isInteger(octet) || octet < 0 || octet > 255)) return false;
  return octets[0] === 10 || octets[0] === 127 || (octets[0] === 169 && octets[1] === 254) || (octets[0] === 192 && octets[1] === 168) || (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31);
};
