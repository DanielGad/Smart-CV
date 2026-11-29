import type { CVData, Theme } from '../../../types/cv.types';
import { densityFor, formatMonth, dateRange } from '../shared';

export default function ExecutiveTemplate({ data, theme }: { data: CVData; theme: Theme }) {
  const { personal, sections, sectionDefs } = data;
  const density = densityFor(theme);
  const fontStack = '"Source Serif 4", Georgia, "Times New Roman", serif';

  const sectionHeading = {
    fontSize: 14, fontWeight: 600 as const, textTransform: 'uppercase' as const, letterSpacing: '0.1em',
    textAlign: 'center' as const, marginBottom: 12, borderBottom: `1px solid ${theme.textPrimary}`, paddingBottom: 4,
  };

  return (
    <div
      style={{
        width: '210mm', minHeight: '297mm', padding: '12mm 12mm', backgroundColor: theme.background,
        fontFamily: fontStack, color: theme.textPrimary, fontSize: 12 * theme.fontScale, lineHeight: density.lh, boxSizing: 'border-box',
      }}
    >
      <header style={{ textAlign: 'center', marginBottom: density.sectionGap * 1.5 }}>
        <h1 style={{ margin: 0, fontSize: 32 * theme.fontScale, fontWeight: 600 }}>{personal.fullName}</h1>
        <div style={{ marginTop: 8, fontSize: 11 * theme.fontScale, color: theme.textMuted }}>
          {[personal.email, personal.phone, personal.location, personal.linkedIn].filter(Boolean).join('  |  ')}
        </div>
      </header>

      {personal.summary && (
        <section style={{ marginBottom: density.sectionGap }}>
          <div style={sectionHeading}>Executive Summary</div>
          <p style={{ fontSize: 12 * theme.fontScale, lineHeight: density.lh, margin: 0, textAlign: 'justify' }}>{personal.summary}</p>
        </section>
      )}

      {sectionDefs.map((def) => {
        const items = sections[def.id] || [];
        if (items.length === 0) return null;

        if (def.renderAs === 'inline') {
          return (
            <section key={def.id} style={{ marginBottom: density.sectionGap }}>
              <div style={sectionHeading}>{def.title}</div>
              <div style={{ textAlign: 'center', fontSize: 12 }}>
                {items.map((it) => it.name).filter(Boolean).join('  •  ')}
              </div>
            </section>
          );
        }

        return (
          <section key={def.id} style={{ marginBottom: density.sectionGap }}>
            <div style={sectionHeading}>{def.title}</div>
            {items.map((it, idx) => (
              <div key={it.id} style={{ marginBottom: idx < items.length - 1 ? density.itemGap : 0, breakInside: 'avoid' }}>
                
                {/* FIXED: CSS Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, alignItems: 'start' }}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 13 }}>{it.company || it.school || it.issuer}</span>
                    <span style={{ fontStyle: 'italic', color: theme.textMuted }}>, {it.position || it.name || it.degree}</span>
                  </div>
                  <div style={{ fontSize: 11, color: theme.textMuted, whiteSpace: 'nowrap' }}>
                    {it.date ? formatMonth(it.date) : dateRange(it.startDate, it.endDate)}
                  </div>
                </div>
                
                {it.location && <div style={{ fontSize: 11, color: theme.textMuted, fontStyle: 'italic', marginTop: 1 }}>{it.location}</div>}
                {it.bullets && (
                  <ul style={{ marginTop: 4, paddingLeft: 16, fontSize: 12, lineHeight: density.lh, textAlign: 'justify', listStyle: 'none' }}>
                    {String(it.bullets).split('\n').filter(Boolean).map((b, i) => (
                      <li key={i} style={{ marginBottom: 2, display: 'flex', gap: 6 }}>
                        <span>•</span> <span>{b.replace(/^[-•\d.]+\s*/, '')}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}