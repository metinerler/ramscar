import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { join } from 'path';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BlogModule } from './blog/blog.module';
import { ServicesModule } from './services/services.module';
import { ContactsModule } from './contacts/contacts.module';
import { PagesModule } from './pages/pages.module';
import { SettingsModule } from './settings/settings.module';
import { FaqModule } from './faq/faq.module';
import { ProductsModule } from './products/products.module';
import { HelpModule } from './help/help.module';
import { UploadModule } from './upload/upload.module';
import { ProductionModule } from './production/production.module';
import { CustomersModule } from './customers/customers.module';
import { CustomerOrdersModule } from './customer-orders/customer-orders.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'sqlite',
        database: join(__dirname, '..', 'ramscar.db'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true, // Production'da false yapın!
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    UsersModule,
    BlogModule,
    ServicesModule,
    ContactsModule,
    PagesModule,
    SettingsModule,
    FaqModule,
    ProductsModule,
    HelpModule,
    UploadModule,
    ProductionModule,
    CustomersModule,
    CustomerOrdersModule,
    PaymentsModule,
  ],
})
export class AppModule {}
