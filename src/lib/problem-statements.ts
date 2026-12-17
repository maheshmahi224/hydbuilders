import fs from 'node:fs';
import path from 'node:path';

export type ProblemDomain = 'Multi-Domain' | 'AI' | 'Web3';
export type ProblemPack = 'Starter' | 'Intermediate' | 'Moderate-Hard' | string;

export type ProblemStatement = {
  id: number;
  domain: ProblemDomain;
  pack: ProblemPack;
  track: string;
  title: string;
  problemStatement: string;
  targetUsers?: string;
  useCase?: string;
  stack?: string[];
  rpcFeatures?: string[];
  deliverable?: string;
  judgingCriteria?: string;
  githubUrl?: string;
  searchSimilarUrl?: string;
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

export function getWeb3ProblemStatements(): ProblemStatement[] {
  const filePath = path.join(process.cwd(), 'src', 'data', 'problem-statements.csv');
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf-8');
  const rows = parseCsvRows(raw);
  if (rows.length <= 1) return [];

  return rows
    .slice(1)
    .filter((cols) => cols.length >= 9 && cols[0].trim() !== '')
    .map((cols) => ({
      id: Number(cols[0]),
      domain: 'Web3' as const,
      pack: cols[1].trim(),
      track: cols[4].trim(),
      title: cols[2].trim(),
      problemStatement: cols[3].trim(),
      targetUsers: cols[5].trim(),
      rpcFeatures: cols[6]
        .split(';')
        .map((s) => s.trim())
        .filter(Boolean),
      deliverable: cols[7].trim(),
      judgingCriteria: cols[8].trim(),
    }));
}

export function getAiProblemStatements(): ProblemStatement[] {
  const filePath = path.join(
    process.cwd(),
    'src',
    'components',
    'resources',
    'files',
    'ai-hackathon-problem-statements-5000.md',
  );
  if (!fs.existsSync(filePath)) return [];

  const raw = fs.readFileSync(filePath, 'utf-8');
  const blocks = raw.split(/\r?\n(?=## \d+\.\s+\[)/);
  const items: ProblemStatement[] = [];
  const headerRe = /^## (\d+)\.\s*\[([^|\]]+)\s*\|\s*([^\]]+)\]\s*(.+)$/;

  for (const block of blocks) {
    const lines = block.trim().split(/\r?\n/);
    if (lines.length === 0) continue;
    const match = lines[0].match(headerRe);
    if (!match) continue;

    const id = Number(match[1]);
    const track = match[2].trim();
    const pack = match[3].trim();
    const title = match[4].trim();

    let useCase = '';
    let stackRaw = '';
    const descLines: string[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (line.startsWith('- Use case:')) {
        useCase = line.replace('- Use case:', '').trim();
      } else if (line.startsWith('- Stack:')) {
        stackRaw = line.replace('- Stack:', '').trim();
      } else {
        descLines.push(line);
      }
    }

    items.push({
      id,
      domain: 'AI',
      pack,
      track,
      title,
      problemStatement: descLines.join(' '),
      useCase,
      stack: stackRaw
        .split('+')
        .map((s) => s.trim())
        .filter(Boolean),
    });
  }

  return items;
}

export function getHydBuilders10kProblemStatements(): ProblemStatement[] {
  const filePath = path.join(
    process.cwd(),
    'src',
    'components',
    'resources',
    'files',
    'hydbuilders-10000-problem-statements.md',
  );
  if (!fs.existsSync(filePath)) return [];

  const raw = fs.readFileSync(filePath, 'utf-8');
  const blocks = raw.split(/\r?\n(?=## \d+\.\s+\[)/);
  const items: ProblemStatement[] = [];
  const headerRe = /^## (\d+)\.\s*\[([^|\]]+)\s*\|\s*([^\]]+)\]\s*(.+)$/;

  for (const block of blocks) {
    const lines = block.trim().split(/\r?\n/);
    if (lines.length === 0) continue;
    const match = lines[0].match(headerRe);
    if (!match) continue;

    const id = Number(match[1]);
    const track = match[2].trim();
    const pack = match[3].trim();
    const title = match[4].trim();

    let githubUrl = '';
    let searchSimilarUrl = '';
    const descLines: string[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (line.startsWith('- GitHub:')) {
        githubUrl = line.replace('- GitHub:', '').trim();
      } else if (line.startsWith('- Search similar:')) {
        searchSimilarUrl = line.replace('- Search similar:', '').trim();
      } else {
        descLines.push(line);
      }
    }

    items.push({
      id,
      domain: 'Multi-Domain',
      pack,
      track,
      title,
      problemStatement: descLines.join(' '),
      githubUrl: githubUrl || undefined,
      searchSimilarUrl: searchSimilarUrl || undefined,
    });
  }

  return items;
}

export function getAllProblemStatements(): ProblemStatement[] {
  return [
    ...getHydBuilders10kProblemStatements(),
    ...getAiProblemStatements(),
    ...getWeb3ProblemStatements(),
  ];
}

export function slugifyTrack(track: string): string {
  return track
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export type ProblemTrackSummary = {
  slug: string;
  track: string;
  count: number;
  domains: ProblemDomain[];
};

export function getProblemStatementTrackIndex(): ProblemTrackSummary[] {
  const all = getAllProblemStatements();
  const map = new Map<string, { track: string; count: number; domains: Set<ProblemDomain> }>();

  for (const item of all) {
    const slug = slugifyTrack(item.track);
    const existing = map.get(slug);
    if (existing) {
      existing.count += 1;
      existing.domains.add(item.domain);
    } else {
      map.set(slug, {
        track: item.track,
        count: 1,
        domains: new Set([item.domain]),
      });
    }
  }

  return Array.from(map.entries())
    .map(([slug, data]) => ({
      slug,
      track: data.track,
      count: data.count,
      domains: Array.from(data.domains),
    }))
    .sort((a, b) => a.track.localeCompare(b.track));
}
