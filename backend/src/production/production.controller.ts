import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProductionService } from './production.service';

@Controller('production')
@UseGuards(JwtAuthGuard)
export class ProductionController {
  constructor(private productionService: ProductionService) {}

  @Get()
  findAll(@Query('status') status?: string) {
    return this.productionService.findAll(status);
  }

  @Get('stats')
  getStats() {
    return this.productionService.getStats();
  }

  @Get('my/:userId')
  findByAssignee(@Param('userId') userId: string) {
    return this.productionService.findByAssignee(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productionService.findOne(id);
  }

  @Post()
  create(@Body() body: any) {
    return this.productionService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.productionService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productionService.remove(id);
  }
}
