import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { HelpService } from './help.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('help')
export class HelpController {
  constructor(private readonly helpService: HelpService) {}

  @Get('categories')
  findAllCategories(@Query('active') active?: string) {
    return this.helpService.findAllCategories(active === 'true');
  }

  @Get('categories/:id')
  findOneCategory(@Param('id') id: string) {
    return this.helpService.findOneCategory(id);
  }

  @Post('categories')
  @UseGuards(JwtAuthGuard)
  createCategory(@Body() body: any) {
    return this.helpService.createCategory(body);
  }

  @Put('categories/:id')
  @UseGuards(JwtAuthGuard)
  updateCategory(@Param('id') id: string, @Body() body: any) {
    return this.helpService.updateCategory(id, body);
  }

  @Delete('categories/:id')
  @UseGuards(JwtAuthGuard)
  removeCategory(@Param('id') id: string) {
    return this.helpService.removeCategory(id);
  }

  @Get('sections')
  findAllSections(@Query('categoryId') categoryId?: string) {
    return this.helpService.findAllSections(categoryId);
  }

  @Get('sections/:id')
  findOneSection(@Param('id') id: string) {
    return this.helpService.findOneSection(id);
  }

  @Post('sections')
  @UseGuards(JwtAuthGuard)
  createSection(@Body() body: any) {
    return this.helpService.createSection(body);
  }

  @Put('sections/:id')
  @UseGuards(JwtAuthGuard)
  updateSection(@Param('id') id: string, @Body() body: any) {
    return this.helpService.updateSection(id, body);
  }

  @Delete('sections/:id')
  @UseGuards(JwtAuthGuard)
  removeSection(@Param('id') id: string) {
    return this.helpService.removeSection(id);
  }
}
