import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { BlogService } from './blog.service';
import { BlogPost } from './blog.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get()
  async findAll(@Query('published') published?: string) {
    const isPublished = published === 'true' ? true : published === 'false' ? false : undefined;
    return this.blogService.findAll(isPublished);
  }

  @Get(':slug')
  async findOne(@Param('slug') slug: string) {
    return this.blogService.findBySlug(slug);
  }

  @Post()
  // @UseGuards(JwtAuthGuard) // Demo amaçlı geçici olarak kaldırıldı
  async create(@Body() blogData: Partial<BlogPost>) {
    return this.blogService.create(blogData);
  }

  @Put(':id')
  // @UseGuards(JwtAuthGuard) // Demo amaçlı geçici olarak kaldırıldı
  async update(@Param('id') id: string, @Body() blogData: Partial<BlogPost>) {
    return this.blogService.update(id, blogData);
  }

  @Delete(':id')
  // @UseGuards(JwtAuthGuard) // Demo amaçlı geçici olarak kaldırıldı
  async remove(@Param('id') id: string) {
    return this.blogService.remove(id);
  }
}
