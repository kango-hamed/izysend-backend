import { Injectable } from '@nestjs/common';
import { PaymentAggregator } from './interfaces/payment-aggregator.interface';

@Injectable()
export class AggregatorsService {
  private defaultAggregator: any;
  private secondaryAggregator: any;

  constructor(defaultAggregator: any, secondaryAggregator?: any) {
    this.defaultAggregator = defaultAggregator;
    this.secondaryAggregator = secondaryAggregator;
  }

  setDefaultAggregator(aggregator: PaymentAggregator) {
    this.defaultAggregator = aggregator;
  }

  setSecondaryAggregator(aggregator: PaymentAggregator) {
    this.secondaryAggregator = aggregator;
  }

  getDefaultAggregator(): any {
    return this.defaultAggregator();
  }

  getSecondaryAggregator(): any {
    return this.secondaryAggregator;
  }
}
