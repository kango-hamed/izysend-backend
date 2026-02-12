import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import {
  PawapayPayinDto,
  PredictProviderDto,
  PredictProviderResponse,
} from './dto/pawapay.dto';

@Injectable()
export class PawapayGateway {
  constructor(private readonly configService: ConfigService) {}
  async processPayin(payload: PawapayPayinDto): Promise<any> {
    const url =
      this.configService.get('PAWAPAY_SANDBOX_URL') ||
      'https://api.sandbox.pawapay.io/v2';
    const token = this.configService.get<string>('PAWAPAY_TOKEN');
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    const providerPrediction = await this.predictProvider({
      phoneNumber: payload.phoneNumber,
    });
    const data = {
      depositId: uuidv4(),
      payer: {
        type: 'MMO',
        accountDetails: {
          phoneNumber: providerPrediction.phoneNumber,
          provider: providerPrediction.provider,
        },
      },
      amount: payload.amount,
      currency: payload.currency,
      preAuthorisationCode: payload?.preAuthorisationCode,
      clientReferenceId: this.generateReference(),
      customerMessage: payload?.customerMessage,
      metadata: [
        {
          country: providerPrediction.country,
          customerEmail: payload?.email,
        },
      ],
    };

    const response = await axios.post(`${url}/deposits`, data, { headers });
    return response.data;
  }

  generateReference(): string {
    return `pay-${new Date().getTime()}`;
  }

  async getBalance(): Promise<any> {
    const url =
      this.configService.get('PAWAPAY_SANDBOX_URL') ||
      'https://api.sandbox.pawapay.io/v2';
    const token = this.configService.get<string>('PAWAPAY_TOKEN');
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    const response = await axios.get(`${url}/wallet-balances`, { headers });
    return response.data;
  }

  async predictProvider(
    payload: PredictProviderDto,
  ): Promise<PredictProviderResponse> {
    const url =
      this.configService.get('PAWAPAY_SANDBOX_URL') ||
      'https://api.sandbox.pawapay.io/v2';
    const token = this.configService.get<string>('PAWAPAY_TOKEN');
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    const data = {
      phoneNumber: payload.phoneNumber,
    };
    const response = await axios.post(`${url}/predict-provider`, data, {
      headers,
    });

    return response.data;
  }
}
