import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import * as XLSX from 'xlsx';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(productData: Partial<Product>): Promise<Product> {
    if (productData.order === undefined || productData.order === null) {
      productData.order = 0;
    }

    const product = this.productsRepository.create(productData);
    return this.productsRepository.save(product);
  }

  async findAll(active?: boolean): Promise<Product[]> {
    const where = active !== undefined ? { active } : {};
    return this.productsRepository.find({
      where,
      order: { order: 'ASC', title: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Product> {
    return this.productsRepository.findOne({ where: { id } });
  }

  async update(id: string, productData: Partial<Product>): Promise<Product> {
    await this.productsRepository.update(id, productData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.productsRepository.delete(id);
  }

  async importFromExcel(buffer: Buffer): Promise<{ imported: number; skipped: number }> {
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows: any[][] = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    // Skip header row
    const dataRows = rows.slice(1);
    let imported = 0;
    let skipped = 0;

    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];
      const brand = String(row[0] ?? '').trim();
      const oem   = String(row[1] ?? '').trim();
      const mann  = String(row[2] ?? '').trim();
      const mahle = String(row[3] ?? '').trim();
      const bosch = String(row[4] ?? '').trim();
      const ufi   = String(row[5] ?? '').trim();

      if (!brand && !oem && !mann && !mahle && !bosch && !ufi) {
        skipped++;
        continue;
      }

      const primaryCode = mann || mahle || bosch || ufi || oem || `PRD-${i + 1}`;
      const category = this.inferCategory(mann, mahle, bosch, ufi, oem);
      const normalizedBrand = brand || 'Markasız';
      const title = `${normalizedBrand} ${category} - ${primaryCode}`;

      const product = this.productsRepository.create({
        brand: normalizedBrand,
        category,
        title,
        description: `Marka: ${normalizedBrand} | Kategori: ${category} | OEM: ${oem}`,
        productCode: primaryCode,
        oemNumbers: oem || null,
        mannCode: mann || null,
        mahleCode: mahle || null,
        boschCode: bosch || null,
        ufiCode: ufi || null,
        order: i,
        active: true,
      });
      await this.productsRepository.save(product);
      imported++;
    }

    return { imported, skipped };
  }

  async clearAll(): Promise<void> {
    await this.productsRepository.clear();
  }

  private inferCategory(mann: string, mahle: string, bosch: string, ufi: string, oem: string): string {
    const m = mann.toUpperCase();
    const mh = mahle.toUpperCase();
    const b = bosch.toUpperCase();
    const u = ufi.toUpperCase();

    if (/^(C\s?\d|LX|LA\s?\d|AF)/.test(m) || /^(LX|LA)/.test(mh) || /^S\s?\d/.test(b)) return 'Hava Filtresi';
    if (/^(W\s?\d|HU|H\s?\d)/.test(m) || /^(OC|OX)/.test(mh) || /^(P\s?\d|F\s?\d)/.test(b) || /^(23|25)/.test(u)) return 'Yağ Filtresi';
    if (/^(WK|PU)/.test(m) || /^(KL|KC)/.test(mh) || /^(F\s?\d|N\s?\d|0\s?4)/.test(b)) return 'Yakıt Filtresi';
    if (/^(CU|CUK|FP)/.test(m) || /^(LA|LAK)/.test(mh)) return 'Kabin Filtresi';

    const all = [m, mh, b, u, oem.toUpperCase()].join(' ');
    if (/HAVA|AIR/.test(all)) return 'Hava Filtresi';
    if (/YAG|OIL/.test(all)) return 'Yağ Filtresi';
    if (/YAKIT|FUEL/.test(all)) return 'Yakıt Filtresi';
    if (/KABIN|CABIN|POLEN/.test(all)) return 'Kabin Filtresi';

    return 'Filtre';
  }
}
