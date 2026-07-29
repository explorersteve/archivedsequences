const strictContentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' data:",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com data:",
  "connect-src 'self' data: blob: https://*.walletconnect.com wss://*.walletconnect.com https://*.walletconnect.org wss://*.walletconnect.org https://explorer-api.walletconnect.com https://api.web3modal.org https://cca-lite.coinbase.com wss://www.walletlink.org",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "media-src 'self' data: blob:",
  "frame-src 'self' https://verify.walletconnect.org",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const rgbContentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' data: https://cdnjs.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com data:",
  "connect-src 'self' https://*.walletconnect.com wss://*.walletconnect.com https://*.walletconnect.org wss://*.walletconnect.org https://explorer-api.walletconnect.com https://api.web3modal.org https://cca-lite.coinbase.com wss://www.walletlink.org https://arweave.net https://*.arweave.net https://ethereum-rpc.publicnode.com https://eth.drpc.org https://eth.llamarpc.com https://0xrpc.io",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "media-src 'self' https://arweave.net https://*.arweave.net",
  "frame-src 'self' https://verify.walletconnect.org",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const driftContentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' data:",
  "style-src 'self' 'unsafe-inline' data:",
  "connect-src 'self' data: blob:",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' data: blob:",
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: strictContentSecurityPolicy,
          },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/rgb.html',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: rgbContentSecurityPolicy,
          },
        ],
      },
      {
        source: '/drift.html',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: driftContentSecurityPolicy,
          },
        ],
      },
    ]
  },
};

export default nextConfig;
