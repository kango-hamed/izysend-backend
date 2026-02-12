import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DtoTopupPurchaseMakeInput, DtoTopupPurchaseResponse, ZenditApi } from '@zenditplatform/zendit-sdk';

@Injectable()
export class ZenditGateway {
  private zenditAPI: ZenditApi;

  constructor(private readonly configService: ConfigService) {
    this.zenditAPI = new ZenditApi(
      this.configService.get('ZENDIT_CLIENT_SECRET'),
    );
  }

  ///
  /// Balance check
  ///
  async getBalance() {
    console.log('====== BALANCE CHECK ======');
    const balance = await this.zenditAPI.balanceGet();
    return balance;
  }

  ///
  /// ESim
  ///

  async eSimOffers() {
    console.log('\n====== ESIM CATALOG ======');
    const { list: eSimOffers } = await this.zenditAPI.esimOffersGet(10, 0);
    return eSimOffers;
  }

  ///
  /// Topups
  ///

  async topUpOffers() {
    console.log('\n====== TOPUP OFFERS ======');
    const topupsOffersGetBody = await this.zenditAPI.topupsOffersGet(10, 0);
    return topupsOffersGetBody.list;
  }

  ///
  /// Vouchers
  ///

  async vouchersOffers() {
    console.log('\n====== VOUCHER CATALOG ======');
    const { list: voucherOffers } = await this.zenditAPI.vouchersOffersGet(10, 0);
    return voucherOffers;
  }

  ///
  /// Purchases
  ///

  async topup(data: DtoTopupPurchaseMakeInput): Promise<DtoTopupPurchaseResponse> {
    console.log('\n====== TOPUP PURCHASE ======');
    return this.zenditAPI.topupsPurchasesPost(data);
  }
}
