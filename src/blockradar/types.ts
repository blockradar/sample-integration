export interface GenerateAddressResponse {
  data: {
    address: string;
    blockchain: {
      id: string;
      name: string;
      slug: string;
      symbol: string;
      isEvmCompatible: boolean;
      tokenStandard: string;
    };
    configurations: {
      disableAutoSweep: boolean;
      enableGaslessWithdraw: boolean;
      showPrivateKey: boolean;
    };
    createdAt: string;
    derivationPath: string;
    id: string;
    isActive: boolean;
    metadata: Record<string, any>;
    name: string;
    network: string;
    type: string;
    updatedAt: string;
  };
  message: string;
  statusCode: number;
}

export interface GenerateAddressRequest {
  disableAutoSweep?: boolean;
  enableGaslessWithdraw?: boolean;
  metadata?: Record<string, any>;
  name?: string;
  showPrivateKey?: boolean;
}
