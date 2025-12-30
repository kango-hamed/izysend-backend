import { Injectable } from '@nestjs/common';
import { ZenditApi } from '@zenditplatform/zendit-sdk';
// import * as uuid from 'uuid';
import * as dotenv from 'dotenv';

dotenv.config();

export const zenditAPI = new ZenditApi(process.env.ZENDIT_CLIENT_SECRET);

@Injectable()
export class ZenditGateway {
  constructor() {}

  ///
  /// Balance check
  ///
  async getBalance() {
    console.log('====== BALANCE CHECK ======');
    const balance = await zenditAPI.balanceGet();
    return balance;
  }

  ///
  /// ESim
  ///

  async eSimOffers() {
    console.log('\n====== ESIM CATALOG ======');
    const { list: eSimOffers } = await zenditAPI.esimOffersGet(10, 0);
    return eSimOffers;
  }

  ///
  /// Topups
  ///

  async topUpOffers() {
    console.log('\n====== TOPUP OFFERS ======');
    const topupsOffersGetBody = await zenditAPI.topupsOffersGet(10, 0);
    return topupsOffersGetBody.list;
  }

  ///
  /// Vouchers
  ///

  async vouchersOffers() {
    console.log('\n====== VOUCHER CATALOG ======');
    const { list: voucherOffers } = await zenditAPI.vouchersOffersGet(10, 0);
    return voucherOffers;
  }
}
