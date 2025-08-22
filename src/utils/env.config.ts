import * as envVar from 'env-var';
import { config } from 'dotenv';

config();

export const env = {
  PORT: envVar.get('PORT').required().asInt(),
  DATABASE_HOST: envVar.get('DATABASE_HOST').required().asString(),
  DATABASE_PORT: envVar.get('DATABASE_PORT').required().asInt(),
  DATABASE_USERNAME: envVar.get('DATABASE_USERNAME').required().asString(),
  DATABASE_PASSWORD: envVar.get('DATABASE_PASSWORD').required().asString(),
  DATABASE_NAME: envVar.get('DATABASE_NAME').required().asString(),
  JWT_SECRET: envVar.get('JWT_SECRET').required().asString(),
  JWT_EXPIRES_IN: envVar.get('JWT_EXPIRES_IN').required().asString(),
  NODE_ENV: envVar.get('NODE_ENV').required().asString(),
  BLOCKRADAR_SOLANA_WALLET_ID: envVar
    .get('BLOCKRADAR_SOLANA_WALLET_ID')
    .required()
    .asString(),
  BLOCKRADAR_SOLANA_WALLET_KEY: envVar
    .get('BLOCKRADAR_SOLANA_WALLET_KEY')
    .required()
    .asString(),
  BLOCKRADAR_SOLANA_USDC_ASSET_ID: envVar
    .get('BLOCKRADAR_SOLANA_USDC_ASSET_ID')
    .required()
    .asString(),

  BLOCKRADAR_BASE_WALLET_ID: envVar
    .get('BLOCKRADAR_BASE_WALLET_ID')
    .required()
    .asString(),
  BLOCKRADAR_BASE_WALLET_KEY: envVar
    .get('BLOCKRADAR_BASE_WALLET_KEY')
    .required()
    .asString(),
  BLOCKRADAR_BASE_USDC_ASSET_ID: envVar
    .get('BLOCKRADAR_BASE_USDC_ASSET_ID')
    .required()
    .asString(),

  BLOCKRADAR_BSC_WALLET_ID: envVar
    .get('BLOCKRADAR_BSC_WALLET_ID')
    .required()
    .asString(),
  BLOCKRADAR_BSC_WALLET_KEY: envVar
    .get('BLOCKRADAR_BSC_WALLET_KEY')
    .required()
    .asString(),
  BLOCKRADAR_BSC_USDT_ASSET_ID: envVar
    .get('BLOCKRADAR_BSC_USDT_ASSET_ID')
    .required()
    .asString(),

  BLOCKRADAR_POLYGON_WALLET_ID: envVar
    .get('BLOCKRADAR_POLYGON_WALLET_ID')
    .required()
    .asString(),
  BLOCKRADAR_POLYGON_WALLET_KEY: envVar
    .get('BLOCKRADAR_POLYGON_WALLET_KEY')
    .required()
    .asString(),
  BLOCKRADAR_POLYGON_USDT_ASSET_ID: envVar
    .get('BLOCKRADAR_POLYGON_USDT_ASSET_ID')
    .required()
    .asString(),

  BLOCKRADAR_TRON_WALLET_ID: envVar
    .get('BLOCKRADAR_TRON_WALLET_ID')
    .required()
    .asString(),
  BLOCKRADAR_TRON_WALLET_KEY: envVar
    .get('BLOCKRADAR_TRON_WALLET_KEY')
    .required()
    .asString(),
  BLOCKRADAR_TRON_USDT_ASSET_ID: envVar
    .get('BLOCKRADAR_TRON_USDT_ASSET_ID')
    .required()
    .asString(),
};
