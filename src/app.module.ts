import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CountriesModule } from './countries/countries.module';
import { ZenditGateway } from './gateways/zendit.gateway';
import { DatabaseModule } from './infrastructure/database/database.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { IdentityModule } from './modules/identity/identity.module';
import { OrdersModule } from './modules/orders/orders.module';
import { PartnersModule } from './modules/partners/partners.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { ProviderRoutingModule } from './provider-routing/provider-routing.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
    }),
    DatabaseModule,
    CountriesModule,
    ProviderRoutingModule,
    CatalogModule,
    IdentityModule,
    OrdersModule,
    PartnersModule,
    PaymentsModule,
  ],
  controllers: [AppController],
  providers: [AppService, ZenditGateway],
})
export class AppModule {}
