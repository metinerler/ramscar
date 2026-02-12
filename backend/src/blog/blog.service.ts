import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BlogPost } from './blog.entity';

@Injectable()
export class BlogService {
  constructor(
    @InjectRepository(BlogPost)
    private blogRepository: Repository<BlogPost>,
  ) {}

  async create(blogData: Partial<BlogPost>): Promise<BlogPost> {
    const blog = this.blogRepository.create(blogData);
    return this.blogRepository.save(blog);
  }

  async findAll(published?: boolean): Promise<BlogPost[]> {
    const where = published !== undefined ? { published } : {};
    return this.blogRepository.find({ where, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<BlogPost> {
    return this.blogRepository.findOne({ where: { id } });
  }

  async findBySlug(slug: string): Promise<BlogPost> {
    return this.blogRepository.findOne({ where: { slug } });
  }

  async update(id: string, blogData: Partial<BlogPost>): Promise<BlogPost> {
    await this.blogRepository.update(id, blogData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.blogRepository.delete(id);
  }
}
