import { technologies } from '../../content/technologies.mjs';
import { GLOSSARY_TERMS } from '@/data/glossary';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { LEARNING_PATHS } from '@/data/learning-paths';
import { DEVELOPER_TOOLS } from '@/data/tools';
import { TOP_NAV_SECTIONS } from '@/lib/navigation';

export type SearchItem = {
  id: string;
  title: string;
  category:
    | 'Technologies'
    | 'Journal'
    | 'Glossary'
    | 'Learning Paths'
    | 'Developer Tools'
    | 'Pages & Programmes';
  description: string;
  href: string;
  keywords?: string;
};

type TechEntry = {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  family: string;
};

export function getSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const t of technologies as TechEntry[]) {
    items.push({
      id: `tech-${t.slug}`,
      title: t.name,
      category: 'Technologies',
      description: t.headline,
      href: `/technologies/${t.slug}`,
      keywords: `${t.family} ${t.intro}`,
    });
  }

  for (const a of JOURNAL_ARTICLES) {
    items.push({
      id: `article-${a.slug}`,
      title: a.title,
      category: 'Journal',
      description: a.summary,
      href: `/journal/${a.slug}`,
      keywords: a.categoryLabel,
    });
  }

  for (const g of GLOSSARY_TERMS) {
    items.push({
      id: `glossary-${g.term}`,
      title: g.term,
      category: 'Glossary',
      description: g.plain,
      href: `/resources/technical-glossary#${encodeURIComponent(g.term.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`,
      keywords: `${g.category} ${g.technical}`,
    });
  }

  for (const lp of LEARNING_PATHS) {
    items.push({
      id: `path-${lp.slug}`,
      title: lp.title,
      category: 'Learning Paths',
      description: lp.introduction,
      href: `/resources/learning-paths#${lp.slug}`,
      keywords: `${lp.category} ${lp.level}`,
    });
  }

  for (const tool of DEVELOPER_TOOLS) {
    items.push({
      id: `tool-${tool.name}`,
      title: tool.name,
      category: 'Developer Tools',
      description: tool.description,
      href: `/resources/developer-tools#${encodeURIComponent(tool.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`,
      keywords: `${tool.category} ${tool.role}`,
    });
  }

  const seenRoutes = new Set<string>();
  for (const section of TOP_NAV_SECTIONS) {
    for (const col of section.columns) {
      for (const link of col.items) {
        if (!seenRoutes.has(link.href)) {
          seenRoutes.add(link.href);
          items.push({
            id: `page-${link.href}`,
            title: link.label,
            category: 'Pages & Programmes',
            description: link.description,
            href: link.href,
            keywords: `${section.label} ${col.heading}`,
          });
        }
      }
    }
  }

  return items;
}
