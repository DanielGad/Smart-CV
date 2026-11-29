import type { CVData, Theme } from '../../types/cv.types';
import ClassicTemplate from './templates/ClassicTemplate';
import SidebarTemplate from './templates/SidebarTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import ModernTemplate from './templates/ModernTemplate';
import ExecutiveTemplate from './templates/ExecutiveTemplate';

interface Props {
  data: CVData;
  theme: Theme;
}

export default function CVPreview({ data, theme }: Props) {
  const Template = {
    classic: ClassicTemplate,
    sidebar: SidebarTemplate,
    minimal: MinimalTemplate,
    modern: ModernTemplate,
    executive: ExecutiveTemplate,
  }[theme.template] ?? ClassicTemplate;   // ← safety fallback

  return (
    <div id="cv-preview" data-template={theme.template}>
      <Template data={data} theme={theme} />
    </div>
  );
}