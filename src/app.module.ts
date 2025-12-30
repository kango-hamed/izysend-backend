import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CountriesModule } from './countries/countries.module';
import { EnseignesModule } from './enseignes/enseignes.module';
import { OrdersModule } from './orders/orders.module';
import { BonsModule } from './bons/bons.module';
import { UsersModule } from './users/users.module';
import { CollectionsModule } from './collections/collections.module';
import { ProviderRoutingModule } from './provider-routing/provider-routing.module';
import { PartenairesModule } from './partenaires/partenaires.module';
import { CategoriesModule } from './categories/categories.module';
import { ZenditGateway } from './gateways/zendit.gateway';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.TYPEORM_HOST,
      port: Number(process.env.TYPEORM_PORT),
      username: process.env.TYPEORM_USERNAME,
      password: process.env.TYPEORM_PASSWORD,
      database: process.env.TYPEORM_DATABASE,
      entities: ['dist/**/*.entity{.ts,.js}'],
      ssl:
        process.env.NODE_ENV === 'production'
          ? { rejectUnauthorized: false }
          : false,
      synchronize: true,
    }),
    CountriesModule,
    EnseignesModule,
    OrdersModule,
    BonsModule,
    UsersModule,
    CollectionsModule,
    ProviderRoutingModule,
    PartenairesModule,
    CategoriesModule,
  ],
  controllers: [AppController],
  providers: [AppService, ZenditGateway],
})
export class AppModule {}
