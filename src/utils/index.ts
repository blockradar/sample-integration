import { WalletType } from 'src/config/blockradar';
import { BlockchainSlug, BlockchainSlugType } from 'src/wallets/types';

export const getWalletTypeFromBlockchain = (
  blockchainSlug: BlockchainSlugType,
): WalletType => {
  // Map blockchain slug to wallet type
  const mapping = {
    [BlockchainSlug.BASE]: WalletType.EVM,
    [BlockchainSlug.BSC]: WalletType.EVM,
    [BlockchainSlug.SOLANA]: WalletType.SOLANA,
    [BlockchainSlug.POLYGON]: WalletType.EVM,
    [BlockchainSlug.TRON]: WalletType.TRON,
  };

  return mapping[blockchainSlug] || WalletType.EVM;
};
