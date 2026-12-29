import type { ProjectBook, ProjectSectionKey } from './projects';

/* Astro escribe las props de la isla dentro del HTML y escapa cada comilla y cada nombre de campo.
   En una sola cadena, el mismo contenido pesa unos 12 KB menos. */
const FIELD = '¦';
const RECORD = '¶';
const FIELDS = ['id', 'spineClass', 'spineLabel', 'ariaLabel', 'bands', 'tag', 'color', 'title', 'subtitle', 'summary'] as const;
const SECTIONS: ProjectSectionKey[] = ['context', 'challenge', 'role', 'team', 'decisions', 'results', 'learnings'];

// Fragmentos de HTML que se repiten en casi cada caso; escapados pesan cuatro o cinco veces más.
const ALIASES: [string, string][] = [
  ['¤1', ' target="_blank" rel="noopener noreferrer">'],
  ['¤2', '<br><br>'],
  ['¤3', 'style="max-width:100%;height:auto" loading="lazy"><figcaption>'],
  ['¤4', '</figcaption></figure>'],
  ['¤5', '<figure style="margin:0"><img src="images/project-evidence/'],
  ['¤6', '<strong>'],
  ['¤7', '</strong>'],
  ['¤8', '<a href="https://']
];
const shorten = (text: string) => ALIASES.reduce((result, [alias, html]) => result.replaceAll(html, alias), text);
const restore = (text: string) => ALIASES.reduce((result, [alias, html]) => result.replaceAll(alias, html), text);

export function packProjects(projects: ProjectBook[]): string {
  return projects.map((project) => {
    const values = [...FIELDS.map((key) => String(project[key] ?? '')), ...SECTIONS.map((key) => project.sections[key] ?? '')];
    if (values.some((value) => /[¦¶¤]/.test(value))) throw new Error(`Separador reservado en el proyecto ${project.id}`);
    return shorten(values.join(FIELD));
  }).join(RECORD);
}

export function unpackProjects(packed: string): ProjectBook[] {
  return restore(packed).split(RECORD).map((record) => {
    const values = record.split(FIELD);
    const project = Object.fromEntries(FIELDS.map((key, index) => [key, values[index]]));
    const sections = Object.fromEntries(SECTIONS.map((key, index) => [key, values[FIELDS.length + index]]).filter(([, value]) => value));
    return { ...project, bands: Number(project.bands), summary: project.summary || undefined, sections } as unknown as ProjectBook;
  });
}
