import type { ProjectBook, ProjectSectionKey } from './projects';

/* Astro escribe las props de la isla dentro del HTML y escapa cada comilla y cada nombre de campo.
   En una sola cadena, el mismo contenido pesa unos 10 KB menos. */
const FIELD = '¦';
const RECORD = '¶';
const FIELDS = ['id', 'spineClass', 'spineLabel', 'ariaLabel', 'bands', 'tag', 'color', 'title', 'subtitle', 'summary'] as const;
const SECTIONS: ProjectSectionKey[] = ['context', 'challenge', 'role', 'team', 'decisions', 'results', 'learnings'];

export function packProjects(projects: ProjectBook[]): string {
  return projects.map((project) => {
    const values = [...FIELDS.map((key) => String(project[key] ?? '')), ...SECTIONS.map((key) => project.sections[key] ?? '')];
    if (values.some((value) => value.includes(FIELD) || value.includes(RECORD))) throw new Error(`Separador reservado en el proyecto ${project.id}`);
    return values.join(FIELD);
  }).join(RECORD);
}

export function unpackProjects(packed: string): ProjectBook[] {
  return packed.split(RECORD).map((record) => {
    const values = record.split(FIELD);
    const project = Object.fromEntries(FIELDS.map((key, index) => [key, values[index]]));
    const sections = Object.fromEntries(SECTIONS.map((key, index) => [key, values[FIELDS.length + index]]).filter(([, value]) => value));
    return { ...project, bands: Number(project.bands), summary: project.summary || undefined, sections } as unknown as ProjectBook;
  });
}
