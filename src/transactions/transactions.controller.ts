import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { InitiateDepositDto } from './dto/initiate-deposit.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('initiate-deposit')
  @HttpCode(HttpStatus.CREATED)
  async initiateDeposit(
    @Body() initiateDepositDto: InitiateDepositDto,
    @Request() req: { user: { id: string } },
  ): Promise<{
    address: string;
  }> {
    return this.transactionsService.initiateDeposit(
      initiateDepositDto,
      req.user.id,
    );
  }

  @Post('webhook')
  webhook() {
    return {
      // TODO: Implement handler for incoming webhooks from blockradar
      statusCode: HttpStatus.OK,
    };
  }
}
