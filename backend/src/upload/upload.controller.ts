import { Controller, Post, Get, UseInterceptors, UploadedFile, UseGuards, Param, Res } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { extname, join } from 'path';
import { existsSync } from 'fs';
import { Response } from 'express';
import { randomUUID } from 'crypto';

const UPLOAD_DIR = join(__dirname, '..', '..', 'uploads');

@Controller('upload')
export class UploadController {
  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: UPLOAD_DIR,
        filename: (_req, file, cb) => {
          const ext = extname(file.originalname).toLowerCase();
          const allowed = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.ico'];
          if (!allowed.includes(ext)) {
            return cb(new Error('Sadece resim dosyaları yüklenebilir'), '');
          }
          cb(null, `${randomUUID()}${ext}`);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    return { url: `/api/upload/${file.filename}` };
  }

  @Get(':filename')
  serveFile(@Param('filename') filename: string, @Res() res: Response) {
    const safe = filename.replace(/[^a-zA-Z0-9._-]/g, '');
    const filePath = join(UPLOAD_DIR, safe);
    if (!existsSync(filePath)) {
      return res.status(404).json({ message: 'Dosya bulunamadı' });
    }
    return res.sendFile(filePath);
  }
}
