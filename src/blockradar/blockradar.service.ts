import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Wallet } from '../wallets/entities/wallet.entity';
import { User } from '../users/entities/user.entity';
import { supportedWallets } from '../config/blockradar';
import { GenerateAddressRequest, GenerateAddressResponse } from './types';
import { BlockchainSlugType } from '../wallets/types';
import { getWalletTypeFromBlockchain } from 'src/utils';

@Injectable()
export class BlockradarService {
  private readonly logger = new Logger(BlockradarService.name);
  private readonly baseUrl = 'https://api.blockradar.co/v1';

  constructor(
    @InjectRepository(Wallet)
    private walletRepository: Repository<Wallet>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async generateAddress(
    userId: string,
    blockchainSlug: BlockchainSlugType,
    request: GenerateAddressRequest,
  ): Promise<Wallet> {
    // Get user details
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new Error(`User not found: ${userId}`);
    }

    const walletConfig = supportedWallets[blockchainSlug];

    if (!walletConfig) {
      throw new Error(`Unsupported blockchain: ${blockchainSlug}`);
    }

    const walletId = walletConfig.id;
    const walletKey = walletConfig.key;

    if (!walletId || !walletKey) {
      throw new Error(`Missing wallet configuration for ${blockchainSlug}`);
    }

    // Call Blockradar API
    const url = `${this.baseUrl}/wallets/${walletId}/addresses`;

    const options = {
      method: 'POST',
      headers: {
        'x-api-key': walletKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    };

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = (await response.json()) as GenerateAddressResponse;
      this.logger.log(`Address generated successfully for user ${userId}`);

      // Create wallet entity
      const wallet = this.walletRepository.create({
        userId: user.id,
        address: data.data.address,
        type: getWalletTypeFromBlockchain(blockchainSlug),
      });

      return await this.walletRepository.save(wallet);
    } catch (error) {
      this.logger.error(
        `Failed to generate address for user ${userId}:`,
        error,
      );
      throw error;
    }
  }
}
