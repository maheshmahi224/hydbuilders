import { technologies } from '../content/technologies.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
await mkdir('docs/technologies',{recursive:true});
for(const t of technologies){const keys=['intro','meaning','architecture','concepts','applications','tools','beginner','intermediate','advanced','project','limits'];await writeFile(`docs/technologies/${t.slug}.md`,`# ${t.name}\n\n${t.headline}\n\n`+keys.map(k=>`## ${k}\n\n${t[k]}`).join('\n\n')+'\n\n## References\n\n'+t.refs.map(([label,url])=>`- [${label}](${url})`).join('\n'));}
console.log(`Exported ${technologies.length} Markdown technology guides.`);
