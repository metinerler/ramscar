import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BlogModule } from './blog/blog.module';
import { ServicesModule } from './services/services.module';
import { ContactsModule } from './contacts/contacts.module';
import { PagesModule } from './pages/pages.module';
import { SettingsModule } from './settings/settings.module';
import { FaqModule } from './faq/faq.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'sqlite',
        database: 'gefco.db',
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
  ],
})
export class AppModule {}
