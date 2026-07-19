import { parse } from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';

export function readCsv<T>(relativePath: string): T[] {
  const filePath = path.resolve(__dirname, '..', relativePath);
  const content = fs.readFileSync(filePath, 'utf-8');
  return parse(content, {
    columns: true,
    skip_empty_lines: true,
  }) as T[];
}