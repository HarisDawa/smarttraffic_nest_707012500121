import { UnprocessableEntityException } from '@nestjs/common';
import { existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { extname } from 'node:path';
import { diskStorage } from 'multer';

const UPLOAD_DIR = 'uploads/insidens';
const MAX_FOTO_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

mkdirSync(UPLOAD_DIR, { recursive: true });

export function deleteStoredFoto(filePath) {
  if (filePath && existsSync(filePath)) unlinkSync(filePath);
}

function fotoError(message) {
  return new UnprocessableEntityException({ message, errors: { foto: [message] } });
}

export function validateFotoSize(file) {
  if (file && file.size > MAX_FOTO_SIZE) {
    deleteStoredFoto(file.path);
    throw fotoError('Ukuran foto maksimal 5 MB.');
  }
}

export const insidenFotoOptions = {
  storage: diskStorage({
    destination: UPLOAD_DIR,
    filename: (request, file, callback) => {
      const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      callback(null, name + extname(file.originalname).toLowerCase());
    },
  }),
  fileFilter: (request, file, callback) => {
    const ext = extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      return callback(fotoError('Format foto harus jpg, jpeg, png, atau webp.'), false);
    }
    callback(null, true);
  },
};
