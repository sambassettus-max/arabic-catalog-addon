import fs from 'fs';
import path from 'path';
import type { DataFile } from './types';
const candidates = [path.join(__dirname, '..', 'data.json'), path.join(process.cwd(), 'data.json')];
const file = candidates.find(p => fs.existsSync(p)) as string;
export const data: DataFile = JSON.parse(fs.readFileSync(file, 'utf-8'));
