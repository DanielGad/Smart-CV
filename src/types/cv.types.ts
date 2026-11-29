// ───────── Field & Section types ─────────

export type FieldType = 'text' | 'textarea' | 'date' | 'url' | 'select';

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  span?: 1 | 2;
}

export type SectionItem = {
  id: string;
  [key: string]: string;
};

export interface SectionDef {
  id: string;
  title: string;
  icon: string;
  fields: FieldDef[];
  isCustom?: boolean;
  renderAs: 'entry' | 'inline';
  itemLabel: (item: SectionItem) => string;
}

// ───────── CV data ─────────

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedIn: string;
  website: string;
  summary: string;
}

export interface CVData {
  personal: PersonalInfo;
  sections: Record<string, SectionItem[]>;
  sectionDefs: SectionDef[];
}

// ───────── Theme ─────────

export interface Theme {
  accent: string;
  textPrimary: string;
  textMuted: string;
  background: string;
  fontFamily: 'sans' | 'serif';
  fontScale: number;
  sectionStyle: 'underline' | 'bar' | 'plain';
  spacing: 'compact' | 'normal' | 'relaxed';
  template: TemplateId;
  letterSpacing?: 'normal' | 'wide';
}


export const defaultTheme: Theme = {
  accent: '#1e40af',
  textPrimary: '#111827',
  textMuted: '#6b7280',
  background: '#ffffff',
  fontFamily: 'sans',
  fontScale: 1,
  sectionStyle: 'underline',
  spacing: 'normal',
  template: 'classic',
  letterSpacing: 'normal',
};

// ───────── Default sections ─────────

export const defaultSections: SectionDef[] = [
  {
    id: 'experience',
    title: 'Work Experience',
    icon: '💼',
    renderAs: 'entry',
    itemLabel: (i) => i.position || 'New position',
    fields: [
      { key: 'position',  label: 'Job Title',    type: 'text',     placeholder: 'Senior Software Engineer', required: true },
      { key: 'company',   label: 'Company',      type: 'text',     placeholder: 'Acme Corp', required: true },
      { key: 'location',  label: 'Location',     type: 'text',     placeholder: 'Remote / Lagos, NG' },
      { key: 'startDate', label: 'Start',        type: 'date' },
      { key: 'endDate',   label: 'End',          type: 'date',     placeholder: 'Leave blank if current' },
      { key: 'bullets',   label: 'Achievements', type: 'textarea', placeholder: 'Led a team of 5 engineers to ship the payments module, cutting checkout time by 40%', span: 2 },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    icon: '🎓',
    renderAs: 'entry',
    itemLabel: (i) => i.degree || 'New degree',
    fields: [
      { key: 'degree',    label: 'Degree',   type: 'text',     placeholder: 'B.Sc. Computer Science', required: true },
      { key: 'school',    label: 'School',   type: 'text',     placeholder: 'University of Lagos', required: true },
      { key: 'location',  label: 'Location', type: 'text',     placeholder: 'Lagos, NG' },
      { key: 'startDate', label: 'Start',    type: 'date' },
      { key: 'endDate',   label: 'End',      type: 'date' },
      { key: 'details',   label: 'Details',  type: 'textarea', placeholder: "GPA 4.5/5.0 · Dean's List", span: 2 },
    ],
  },
  {
    id: 'skills',
    title: 'Skills',
    icon: '⚡',
    renderAs: 'inline',
    itemLabel: (i) => i.name || 'New skill',
    fields: [
      { key: 'name',  label: 'Skill',       type: 'text',   placeholder: 'TypeScript' },
      { key: 'level', label: 'Proficiency', type: 'select', options: ['Beginner', 'Intermediate', 'Advanced', 'Expert'] },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: '🚀',
    renderAs: 'entry',
    itemLabel: (i) => i.name || 'New project',
    fields: [
      { key: 'name',      label: 'Project',     type: 'text',     placeholder: 'CV Builder', required: true },
      { key: 'link',      label: 'Link',        type: 'url',      placeholder: 'github.com/you/cv' },
      { key: 'startDate', label: 'Start',       type: 'date' },
      { key: 'endDate',   label: 'End',         type: 'date' },
      { key: 'bullets',   label: 'Description', type: 'textarea', placeholder: 'Built a CV generator with PDF export using React + Tailwind', span: 2 },
    ],
  },
  {
    id: 'certifications',
    title: 'Certifications',
    icon: '🏅',
    renderAs: 'entry',
    itemLabel: (i) => i.name || 'New certification',
    fields: [
      { key: 'name',   label: 'Certification', type: 'text', placeholder: 'AWS Solutions Architect', required: true, span: 2 },
      { key: 'issuer', label: 'Issuer',        type: 'text', placeholder: 'Amazon Web Services' },
      { key: 'date',   label: 'Date',          type: 'date' },
    ],
  },
  {
    id: 'references',
    title: 'References',
    icon: '👥',
    renderAs: 'entry',
    itemLabel: (i) => i.name || 'New reference',
    fields: [
      { key: 'name',     label: 'Name',         type: 'text', placeholder: 'Jane Smith', span: 2 },
      { key: 'title',    label: 'Job Title',    type: 'text', placeholder: 'Engineering Manager' },
      { key: 'company',  label: 'Company',      type: 'text', placeholder: 'Acme Corp' },
      { key: 'email',    label: 'Email',        type: 'text' },
      { key: 'phone',    label: 'Phone',        type: 'text' },
      { key: 'relation', label: 'Relationship', type: 'text', placeholder: 'Direct manager, 2020–2023', span: 2 },
    ],
  },
];

// ───────── Initial data ─────────

export const initialCVData: CVData = {
  personal: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedIn: '',
    website: '',
    summary: '',
  },
  sections: {
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    references: [],
  },
  sectionDefs: defaultSections,
};

export type TemplateId = 'classic' | 'sidebar' | 'minimal' | 'modern' | 'executive';

export interface Theme {
  accent: string;
  textPrimary: string;
  textMuted: string;
  background: string;
  fontFamily: 'sans' | 'serif';
  fontScale: number;
  sectionStyle: 'underline' | 'bar' | 'plain';
  spacing: 'compact' | 'normal' | 'relaxed';
  template: TemplateId;  
}

