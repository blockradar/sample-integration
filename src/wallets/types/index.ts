export const BlockchainSlug = {
  BASE: 'BASE',
  BSC: 'BSC',
  SOLANA: 'SOLANA',
  POLYGON: 'POLYGON',
  TRON: 'TRON',
} as const;

export type BlockchainSlugType =
  (typeof BlockchainSlug)[keyof typeof BlockchainSlug];

export const AssetSlug = {
  USDT: 'USDT',
  USDC: 'USDC',
} as const;

export type AssetSlugType = (typeof AssetSlug)[keyof typeof AssetSlug];
