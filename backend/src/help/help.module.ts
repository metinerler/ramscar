import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HelpCategory } from './help-category.entity';
import { HelpSection } from './help-section.entity';
import { HelpService } from './help.service';
import { HelpController } from './help.controller';

@Module({
  imports: [TypeOrmModule.forFeature([HelpCategory, HelpSection])],
  providers: [HelpService],
  controllers: [HelpController],
  exports: [HelpService],
})
export class HelpModule {}
