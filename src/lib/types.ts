export type Section = { id: string; title: string; body: string };
export type ContentPage = { route: string; title: string; headline: string; description: string; category: string; kind: 'organisation' | 'technology' | 'programme' | 'partner' | 'resource' | 'article' | 'event' | 'legal' | 'innovation'; sections: Section[]; related: string[]; status: 'reference' | 'proposed' | 'review-required'; diagram?: string[]; references?: { label: string; url: string }[] };
export type Term = { term: string; category: string; plain: string; technical: string; example: string; related: string[]; route: string };
export type Tool = { name: string; category: string; description: string; audience: string; role: string; use: string; limitation: string; url: string };
