import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const value = (name: string): string => env[name] ?? env[`VITE_${name}`] ?? '';

  return {
  plugins: [react()],
  define: {
    __WEB_DEV__: mode !== 'production',
    'process.env': {},
    'process.env.APP_MODE': JSON.stringify(value('APP_MODE')),
    'process.env.API_BASE_URL': JSON.stringify(value('API_BASE_URL')),
    'process.env.IDENTITY_PROVIDER_URL': JSON.stringify(value('IDENTITY_PROVIDER_URL')),
    'process.env.IDENTITY_PROVIDER_CLIENT_ID': JSON.stringify(value('IDENTITY_PROVIDER_CLIENT_ID')),
    'process.env.IDENTITY_PROVIDER_REDIRECT_URI': JSON.stringify(value('IDENTITY_PROVIDER_REDIRECT_URI')),
    'process.env.IDENTITY_PROVIDER_SIGN_IN_URL': JSON.stringify(value('IDENTITY_PROVIDER_SIGN_IN_URL')),
    'process.env.ARTIFACT_RETRIEVAL_HOST': JSON.stringify(value('ARTIFACT_RETRIEVAL_HOST')),
    'process.env.API_VERSION': JSON.stringify(value('API_VERSION')),
    'process.env.APP_WEB_URL': JSON.stringify(value('APP_WEB_URL')),
    'process.env.API_TIMEOUT_MS': JSON.stringify(value('API_TIMEOUT_MS')),
    'process.env.UPLOAD_TIMEOUT_MS': JSON.stringify(value('UPLOAD_TIMEOUT_MS')),
    'process.env.API_RETRY_ATTEMPTS': JSON.stringify(value('API_RETRY_ATTEMPTS')),
  },
  resolve: {
    alias: [{ find: '@', replacement: path.resolve(__dirname, 'src') }],
    extensions: ['.web.tsx', '.web.ts', '.tsx', '.ts', '.jsx', '.js'],
  },
  server: { port: 5173 },
  build: { outDir: 'dist', sourcemap: true },
  };
});
