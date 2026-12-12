import { Transform } from 'class-transformer';
import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);

export class UpdateInsidenDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Judul insiden wajib diisi' })
  @MaxLength(200)
  judul;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Deskripsi wajib diisi' })
  deskripsi;

  @IsOptional()
  @IsIn(['Ringan', 'Sedang', 'Berat'])
  tingkat_keparahan;

  @IsOptional()
  @IsIn(['Aktif', 'Selesai'])
  status;

  @IsOptional()
  @IsIn(['PATCH'])
  _method;

  @IsOptional()
  @IsIn(['0', '1'])
  remove_foto;
}
