import { Dependencies, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { getRepositoryToken } from '@nestjs/typeorm';
import { existsSync } from 'node:fs';
import { Jalur } from '../jalurs/jalur.entity';
import { Insiden } from './insiden.entity';
import { deleteStoredFoto } from './upload.config';

@Injectable()
@Dependencies(getRepositoryToken(Insiden), getRepositoryToken(Jalur), ConfigService)
export class InsidensService {
  constructor(insidensRepository, jalursRepository, config) {
    this.insidensRepository = insidensRepository;
    this.jalursRepository = jalursRepository;
    this.config = config;
  }

  toResponse(ins) {
    const appUrl = this.config.get('APP_URL') || 'http://localhost:3000';
    return {
      id: ins.id,
      jalur_id: ins.jalur_id,
      user_id: ins.user_id,
      judul: ins.judul,
      deskripsi: ins.deskripsi,
      tingkat_keparahan: ins.tingkat_keparahan,
      status: ins.status,
      foto_name: ins.foto_name,
      foto_url: ins.foto_path ? `${appUrl}/api/insidens/${ins.id}/foto` : null,
      created_at: ins.created_at,
      updated_at: ins.updated_at,
      jalur: ins.jalur ? { id: ins.jalur.id, nama_jalur: ins.jalur.nama_jalur, lokasi: ins.jalur.lokasi } : null,
      user: ins.user ? { id: ins.user.id, name: ins.user.name, email: ins.user.email } : null,
    };
  }

  async findEntity(id) {
    const ins = await this.insidensRepository.findOne({
      where: { id: Number(id) },
      relations: { jalur: true, user: true },
    });
    if (!ins) throw new NotFoundException('Laporan insiden tidak ditemukan');
    return ins;
  }

  async findOwned(id, userId) {
    const ins = await this.findEntity(id);
    if (ins.user_id !== Number(userId)) {
      throw new ForbiddenException('Anda tidak memiliki izin untuk mengubah laporan insiden ini');
    }
    return ins;
  }

  async findAll() {
    const list = await this.insidensRepository.find({
      relations: { jalur: true, user: true },
      order: { created_at: 'DESC' },
    });
    return list.map((i) => this.toResponse(i));
  }

  async findOne(id) {
    return this.toResponse(await this.findEntity(id));
  }

  async create(data, userId, file) {
    const jalur = await this.jalursRepository.findOne({ where: { id: Number(data.jalur_id) } });
    if (!jalur) {
      deleteStoredFoto(file?.path);
      throw new NotFoundException('Jalur tidak ditemukan');
    }
    const ins = await this.insidensRepository.save(
      this.insidensRepository.create({
        jalur_id: jalur.id,
        user_id: Number(userId),
        judul: data.judul,
        deskripsi: data.deskripsi,
        tingkat_keparahan: data.tingkat_keparahan || 'Sedang',
        status: 'Aktif',
        foto_name: file ? file.originalname : null,
        foto_path: file ? file.path : null,
      }),
    );
    return this.findOne(ins.id);
  }

  async update(id, data, userId, file) {
    let ins;
    try {
      ins = await this.findOwned(id, userId);
    } catch (error) {
      deleteStoredFoto(file?.path);
      throw error;
    }
    if (data.judul !== undefined) ins.judul = data.judul;
    if (data.deskripsi !== undefined) ins.deskripsi = data.deskripsi;
    if (data.tingkat_keparahan !== undefined) ins.tingkat_keparahan = data.tingkat_keparahan;
    if (data.status !== undefined) ins.status = data.status;

    if (file) {
      deleteStoredFoto(ins.foto_path);
      ins.foto_name = file.originalname;
      ins.foto_path = file.path;
    } else if (data.remove_foto === '1') {
      deleteStoredFoto(ins.foto_path);
      ins.foto_name = null;
      ins.foto_path = null;
    }

    await this.insidensRepository.save(ins);
    return this.findOne(ins.id);
  }

  async remove(id, userId) {
    const ins = await this.findOwned(id, userId);
    deleteStoredFoto(ins.foto_path);
    await this.insidensRepository.remove(ins);
    return { message: 'Laporan insiden berhasil dihapus' };
  }

  async findFoto(id) {
    const ins = await this.findEntity(id);
    if (!ins.foto_path || !existsSync(ins.foto_path)) {
      throw new NotFoundException('Foto insiden tidak ditemukan');
    }
    return ins;
  }
}
