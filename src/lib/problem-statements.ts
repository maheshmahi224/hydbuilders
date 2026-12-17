import fs from 'node:fs';
import path from 'node:path';

export type ProblemPack = 'Starter' | 'Intermediate' | 'Moderate-Hard' | string;

export type ProblemStatement = {
  id: number;
  pack: ProblemPack;
  title: string;
  problemStatement: string;
  chain: string;
  targetUsers: string;
  rpcFeatures: string[];
  deliverable: string;
  judgingCriteria: string;
};

function parseCsvRows(raw: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    const next = raw[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i++;
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

export function getAllProblemStatements(): ProblemStatement[] {
  const filePath = path.join(process.cwd(), 'src', 'data', 'problem-statements.csv');
  const raw = fs.readFileSync(filePath, 'utf-8');
  const rows = parseCsvRows(raw);
  if (rows.length <= 1) return [];

  return rows
    .slice(1)
    .filter((cols) => cols.length >= 9 && cols[0].trim() !== '')
    .map((cols) => ({
      id: Number(cols[0]),
      pack: cols[1].trim(),
      title: cols[2].trim(),
      problemStatement: cols[3].trim(),
      chain: cols[4].trim(),
      targetUsers: cols[5].trim(),
      rpcFeatures: cols[6]
        .split(';')
        .map((s) => s.trim())
        .filter(Boolean),
      deliverable: cols[7].trim(),
      judgingCriteria: cols[8].trim(),
    }));
}
