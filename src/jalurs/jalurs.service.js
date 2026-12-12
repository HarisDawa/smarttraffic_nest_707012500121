import { Dependencies, Injectable, NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Jalur } from './jalur.entity';

@Injectable()
@Dependencies(getRepositoryToken(Jalur))
export class JalursService {
  constructor(jalursRepository) {
    this.jalursRepository = jalursRepository;
  }

  findAll() {
    return this.jalursRepository.find({ order: { created_at: 'DESC' } });
  }

  async findOne(id) {
    const jalur = await this.jalursRepository.findOne({
      where: { id: Number(id) },
      relations: { insidens: true },
    });
    if (!jalur) throw new NotFoundException('Jalur tidak ditemukan');
    return jalur;
  }

  create(data) {
    return this.jalursRepository.save(
      this.jalursRepository.create({
        nama_jalur: data.nama_jalur,
        lokasi: data.lokasi,
        panjang_km: Number(data.panjang_km),
        status_lalu_lintas: data.status_lalu_lintas || 'Lancar',
      }),
    );
  }

  async update(id, data) {
    const jalur = await this.findOne(id);
    if (data.nama_jalur !== undefined) jalur.nama_jalur = data.nama_jalur;
    if (data.lokasi !== undefined) jalur.lokasi = data.lokasi;
    if (data.panjang_km !== undefined) jalur.panjang_km = Number(data.panjang_km);
    if (data.status_lalu_lintas !== undefined) jalur.status_lalu_lintas = data.status_lalu_lintas;
    return this.jalursRepository.save(jalur);
  }

  async remove(id) {
    const jalur = await this.findOne(id);
    await this.jalursRepository.remove(jalur);
    return { message: 'Jalur berhasil dihapus' };
  }
}
