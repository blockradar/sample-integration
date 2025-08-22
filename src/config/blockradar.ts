import { env } from 'src/utils/env.config';
import { BlockchainSlug, AssetSlug } from 'src/wallets/types';

export const supportedWallets = {
  [BlockchainSlug.BASE]: {
    id: env.BLOCKRADAR_BASE_WALLET_ID,
    key: env.BLOCKRADAR_BASE_WALLET_KEY,
    asset: {
      [AssetSlug.USDC]: {
        id: env.BLOCKRADAR_BASE_USDC_ASSET_ID,
      },
    },
  },
  [BlockchainSlug.BSC]: {
    id: env.BLOCKRADAR_BSC_WALLET_ID,
    key: env.BLOCKRADAR_BSC_WALLET_KEY,
    asset: {
      [AssetSlug.USDT]: {
        id: env.BLOCKRADAR_BSC_USDT_ASSET_ID,
      },
    },
  },
  [BlockchainSlug.SOLANA]: {
    id: env.BLOCKRADAR_SOLANA_WALLET_ID,
    key: env.BLOCKRADAR_SOLANA_WALLET_KEY,
    asset: {
      [AssetSlug.USDC]: {
        id: env.BLOCKRADAR_SOLANA_USDC_ASSET_ID,
      },
    },
  },
  [BlockchainSlug.POLYGON]: {
    id: env.BLOCKRADAR_POLYGON_WALLET_ID,
    key: env.BLOCKRADAR_POLYGON_WALLET_KEY,
    asset: {
      [AssetSlug.USDC]: {
        id: env.BLOCKRADAR_POLYGON_USDT_ASSET_ID,
      },
    },
  },
  [BlockchainSlug.TRON]: {
    id: env.BLOCKRADAR_TRON_WALLET_ID,
    key: env.BLOCKRADAR_TRON_WALLET_KEY,
    asset: {
      [AssetSlug.USDT]: {
        id: env.BLOCKRADAR_TRON_USDT_ASSET_ID,
      },
    },
  },
};

export enum WalletType {
  EVM = 'EVM',
  SOLANA = 'SOLANA',
  TRON = 'TRON',
}

export const addressChainMapping = {
  [BlockchainSlug.BSC]: WalletType.EVM,
  [BlockchainSlug.BASE]: WalletType.EVM,
  [BlockchainSlug.SOLANA]: WalletType.SOLANA,
  [BlockchainSlug.POLYGON]: WalletType.EVM,
  [BlockchainSlug.TRON]: WalletType.TRON,
} as const;
