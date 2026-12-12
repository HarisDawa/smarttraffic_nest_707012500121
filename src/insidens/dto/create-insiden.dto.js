import { Transform, Type } from 'class-transformer';
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);

export class CreateInsidenDto {
  @Type(() => Number)
  @IsInt({ message: 'ID jalur harus berupa angka bulat' })
  @Min(1)
  jalur_id;

  @Transform(trim)
  @IsString({ message: 'Judul insiden harus berupa teks' })
  @IsNotEmpty({ message: 'Judul insiden wajib diisi' })
  @MaxLength(200)
  judul;

  @Transform(trim)
  @IsString({ message: 'Deskripsi harus berupa teks' })
  @IsNotEmpty({ message: 'Deskripsi insiden wajib diisi' })
  deskripsi;

  @IsOptional()
  @IsIn(['Ringan', 'Sedang', 'Berat'], { message: 'Tingkat keparahan harus Ringan, Sedang, atau Berat' })
  tingkat_keparahan;
}
