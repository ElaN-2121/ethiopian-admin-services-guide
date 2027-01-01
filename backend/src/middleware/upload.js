import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import multer from 'multer';
import { AppError } from './errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const HANDLER_DOCS_DIR = path.resolve(__dirname, '../../storage/handler-docs');
export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
export const MAX_TOTAL_FILES = 4;

export const HANDLER_DOC_FIELDS = [
  { name: 'experience', maxCount: 1 },
  { name: 'workplaces', maxCount: 1 },
  { name: 'education', maxCount: 1 },
  { name: 'fayda', maxCount: 1 },
];

const ALLOWED_TYPES = new Map([
  ['application/pdf', ['.pdf']],
  ['image/jpeg', ['.jpg', '.jpeg']],
  ['image/png', ['.png']],
]);

function ensureStorageDir() {
  fs.mkdirSync(HANDLER_DOCS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination(_req, _file, cb) {
    ensureStorageDir();
    cb(null, HANDLER_DOCS_DIR);
  },
  filename(_req, file, cb) {
    const allowedExts = ALLOWED_TYPES.get(file.mimetype);
    const originalExt = path.extname(file.originalname || '').toLowerCase();
    const ext = allowedExts && allowedExts.includes(originalExt) ? originalExt : allowedExts?.[0];
    if (!ext) {
      return cb(new AppError(400, 'INVALID_FILE_TYPE', 'Only PDF, JPG, and PNG files are allowed'));
    }
    return cb(null, `${crypto.randomUUID()}${ext}`);
  },
});

function fileFilter(_req, file, cb) {
  const allowedExts = ALLOWED_TYPES.get(file.mimetype);
  const originalExt = path.extname(file.originalname || '').toLowerCase();

  if (!allowedExts || !allowedExts.includes(originalExt)) {
    return cb(new AppError(400, 'INVALID_FILE_TYPE', 'Only PDF, JPG, and PNG files are allowed'));
  }

  return cb(null, true);
}

const handlerDocsUploader = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: MAX_TOTAL_FILES,
  },
});

export const uploadHandlerDocs = handlerDocsUploader.fields(HANDLER_DOC_FIELDS);
