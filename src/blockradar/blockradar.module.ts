import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BlockradarService } from './blockradar.service';
import { Wallet } from '../wallets/entities/wallet.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Wallet, User])],
  providers: [BlockradarService],
  exports: [BlockradarService],
})
export class BlockradarModule {}
