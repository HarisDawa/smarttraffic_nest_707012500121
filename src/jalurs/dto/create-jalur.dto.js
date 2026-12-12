import { Transform, Type } from 'class-transformer';
import { IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);

export class CreateJalurDto {
  @Transform(trim)
  @IsString({ message: 'Nama jalur harus berupa teks' })
  @IsNotEmpty({ message: 'Nama jalur wajib diisi' })
  @MaxLength(150)
  nama_jalur;

  @Transform(trim)
  @IsString({ message: 'Lokasi harus berupa teks' })
  @IsNotEmpty({ message: 'Lokasi wajib diisi' })
  @MaxLength(200)
  lokasi;

  @Type(() => Number)
  @IsNumber({}, { message: 'Panjang km harus berupa angka' })
  @Min(0.1, { message: 'Panjang minimal 0.1 km' })
  panjang_km;

  @IsOptional()
  @IsIn(['Lancar', 'Padat', 'Macet'], { message: 'Status harus Lancar, Padat, atau Macet' })
  status_lalu_lintas;
}
