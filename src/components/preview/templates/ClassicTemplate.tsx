import type { CVData, Theme, SectionDef } from '../../../types/cv.types';
import {
  densityFor, fontStackFor, headingStyle,
  renderEntrySection, renderInlineSection,
} from '../shared';

export default function ClassicTemplate({ data, theme }: { data: CVData; theme: Theme }) {
  const { personal, sections, sectionDefs } = data;
  const density = densityFor(theme);

  const renderSection = (def: SectionDef) => {
    const items = sections[def.id] || [];
    return def.renderAs === 'inline'
      ? renderInlineSection(def, items, theme)
      : renderEntrySection(def, items, theme);
  };

  return (
    <div
      id="cv-preview"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '12mm 12mm',
        backgroundColor: theme.background,
        fontFamily: fontStackFor(theme),
        color: theme.textPrimary,
        fontSize: 12 * theme.fontScale,
        lineHeight: density.lh,
        letterSpacing: theme.letterSpacing === 'wide' ? '0.05em' : 'normal', // ← NEW
        boxSizing: 'border-box',
      }}
    >
      <header style={{ borderBottom: `2px solid ${theme.accent}`, paddingBottom: 10, marginBottom: density.sectionGap, }}>
        <h1 style={{ margin: 0, fontSize: 26 * theme.fontScale, fontWeight: 700, color: theme.accent, letterSpacing: '-0.01em' }}>
          {personal.fullName || 'Your Name'}
        </h1>
        {personal.jobTitle && (
          <div style={{ fontSize: 13 * theme.fontScale, marginTop: 2 }}>{personal.jobTitle}</div>
        )}
        {/* Contact row - joined with · to prevent html2canvas overlap */}
        <div style={{ marginTop: 8, fontSize: 11 * theme.fontScale, color: theme.textMuted }}>
          {[personal.email, personal.phone, personal.location, personal.linkedIn, personal.website]
            .filter(Boolean)
            .join('  ·  ')}
        </div>
      </header>

      {personal.summary && (
        <section style={{ marginBottom: density.sectionGap }}>
          <h2 style={headingStyle(theme)}>Professional Summary</h2>
          <p style={{ fontSize: 12 * theme.fontScale, lineHeight: density.lh, margin: 0 }}>
            {personal.summary}
          </p>
        </section>
      )}

      {sectionDefs.map(renderSection)}
    </div>
  );
}