import { IsString } from 'class-validator';
import type { BlockchainSlugType } from 'src/wallets/types';

export class InitiateDepositDto {
  @IsString()
  blockchain: BlockchainSlugType;

  @IsString()
  token: string;
}
