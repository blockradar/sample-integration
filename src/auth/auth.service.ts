import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../users/entities/user.entity';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { BlockradarService } from '../blockradar/blockradar.service';
import { BlockchainSlug } from '../wallets/types';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
    private blockradarService: BlockradarService,
  ) {}

  async signup(signupDto: SignupDto) {
    const { name, email, password } = signupDto;

    const existingUser = await this.userRepository.findOne({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.userRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    const savedUser = await this.userRepository.save(user);

    try {
      // TODO: this can be refactored as event based approach without blocking the user signup
      await this.blockradarService.generateAddress(
        savedUser.id,
        BlockchainSlug.SOLANA,
        {
          metadata: {
            user_id: savedUser.id,
            user_email: savedUser.email,
          },
          name: `${savedUser.name} Solana Wallet`,
          disableAutoSweep: true,
          enableGaslessWithdraw: true,
          showPrivateKey: false,
        },
      );
      await this.blockradarService.generateAddress(
        savedUser.id,
        BlockchainSlug.BASE,
        {
          metadata: {
            user_id: savedUser.id,
            user_email: savedUser.email,
          },
          name: `${savedUser.name} EVM Wallet`,
          disableAutoSweep: true,
          enableGaslessWithdraw: true,
          showPrivateKey: false,
        },
      );
      await this.blockradarService.generateAddress(
        savedUser.id,
        BlockchainSlug.TRON,
        {
          metadata: {
            user_id: savedUser.id,
            user_email: savedUser.email,
          },
          name: `${savedUser.name} Tron Wallet`,
          disableAutoSweep: true,
          enableGaslessWithdraw: true,
          showPrivateKey: false,
        },
      );
    } catch (error) {
      console.error('Failed to create wallet for user:', error);
    }

    const payload = { email: savedUser.email, sub: savedUser.id };
    const token = this.jwtService.sign(payload);

    return {
      user: {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email,
      },
      token,
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Find user
    const user = await this.userRepository.findOne({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Generate JWT token
    const payload = { email: user.email, sub: user.id };
    const token = this.jwtService.sign(payload);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token,
    };
  }
}
