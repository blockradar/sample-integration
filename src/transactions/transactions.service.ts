import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity';
import { InitiateDepositDto } from './dto/initiate-deposit.dto';
import { getWalletTypeFromBlockchain } from 'src/utils';
import { Wallet } from 'src/wallets/entities/wallet.entity';
import { BlockradarService } from 'src/blockradar';

import { User } from 'src/users/entities/user.entity';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
    @InjectRepository(Wallet)
    private readonly walletRepository: Repository<Wallet>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly blockradarService: BlockradarService,
  ) {}

  async initiateDeposit(
    initiateDepositDto: InitiateDepositDto,
    userId: string,
  ): Promise<{
    address: string;
  }> {
    const { blockchain } = initiateDepositDto;
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const walletType = getWalletTypeFromBlockchain(blockchain);
    let wallet = await this.walletRepository.findOne({
      where: {
        userId,
        type: walletType,
      },
    });

    if (!wallet) {
      const newWallet = await this.blockradarService.generateAddress(
        userId,
        blockchain,
        {
          metadata: {
            user_id: userId,
            user_email: user.email,
          },
          name: `${user.name} ${blockchain} Wallet`,
          disableAutoSweep: true,
          enableGaslessWithdraw: true,
          showPrivateKey: false,
        },
      );
      wallet = newWallet;
    }

    return {
      address: wallet.address,
    };
  }
}
