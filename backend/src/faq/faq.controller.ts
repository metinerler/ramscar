import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { FaqService } from './faq.service';
import { Faq } from './faq.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('faq')
export class FaqController {
  constructor(private faqService: FaqService) {}

  @Get()
  async findAll(): Promise<Faq[]> {
    return this.faqService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Faq> {
    return this.faqService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Body() createFaqDto: Partial<Faq>): Promise<Faq> {
    return this.faqService.create(createFaqDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateFaqDto: Partial<Faq>,
  ): Promise<Faq> {
    return this.faqService.update(id, updateFaqDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string): Promise<void> {
    return this.faqService.remove(id);
  }

  @Get('admin/all')
  @UseGuards(JwtAuthGuard)
  async findAllForAdmin(): Promise<Faq[]> {
    return this.faqService.findAllForAdmin();
  }
}
