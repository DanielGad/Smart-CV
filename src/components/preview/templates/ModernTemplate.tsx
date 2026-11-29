import type { CVData, Theme } from '../../../types/cv.types';
import { densityFor, fontStackFor, formatMonth, dateRange } from '../shared';

export default function ModernTemplate({ data, theme }: { data: CVData; theme: Theme }) {
  const { personal, sections, sectionDefs } = data;
  const density = densityFor(theme);

  const sectionLabel = {
    fontSize: 11, fontWeight: 700 as const, letterSpacing: '0.1em', textTransform: 'uppercase' as const,
    color: theme.accent, marginBottom: 10, borderBottom: `1px solid ${theme.accent}33`, paddingBottom: 4,
  };

  return (
    <div
      style={{
        width: '210mm', minHeight: '297mm', padding: '12mm 12mm', backgroundColor: theme.background,
        fontFamily: fontStackFor(theme), color: theme.textPrimary, fontSize: 12 * theme.fontScale,
        lineHeight: density.lh, boxSizing: 'border-box',
      }}
    >
      <header style={{ marginBottom: density.sectionGap * 1.2 }}>
        <h1 style={{ margin: 0, fontSize: 28 * theme.fontScale, fontWeight: 800 }}>{personal.fullName}</h1>
        <div style={{ fontSize: 14 * theme.fontScale, color: theme.accent, marginTop: 4, fontWeight: 500 }}>{personal.jobTitle}</div>
        <div style={{ marginTop: 8, fontSize: 11 * theme.fontScale, color: theme.textMuted }}>
          {[personal.email, personal.phone, personal.location, personal.linkedIn, personal.website].filter(Boolean).join('  ·  ')}
        </div>
      </header>

      {personal.summary && (
        <section style={{ marginBottom: density.sectionGap }}>
          <div style={sectionLabel}>Profile</div>
          <p style={{ fontSize: 12 * theme.fontScale, lineHeight: density.lh, margin: 0 }}>{personal.summary}</p>
        </section>
      )}

      {sectionDefs.map((def) => {
        const items = sections[def.id] || [];
        if (items.length === 0) return null;

        if (def.renderAs === 'inline') {
          return (
            <section key={def.id} style={{ marginBottom: density.sectionGap }}>
              <div style={sectionLabel}>{def.title}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 12px', fontSize: 12 }}>
                {items.map((it) => <span key={it.id}>{it.name}{it.level ? ` (${it.level})` : ''}</span>)}
              </div>
            </section>
          );
        }

        return (
          <section key={def.id} style={{ marginBottom: density.sectionGap }}>
            <div style={sectionLabel}>{def.title}</div>
            {items.map((it, idx) => (
              <div key={it.id} style={{ marginBottom: idx < items.length - 1 ? density.itemGap : 0, breakInside: 'avoid' }}>
                
                {/* FIXED: Using CSS Grid instead of Flexbox */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, alignItems: 'start' }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{it.position || it.name || it.degree || ''}</div>
                  <div style={{ fontSize: 11, color: theme.textMuted, whiteSpace: 'nowrap' }}>
                    {it.date ? formatMonth(it.date) : dateRange(it.startDate, it.endDate)}
                  </div>
                </div>

                <div style={{ fontSize: 12, color: theme.textMuted, marginTop: 2 }}>
                  {it.company || it.school || it.issuer} {it.location && ` — ${it.location}`}
                </div>
                {it.bullets && (
                  <ul style={{ marginTop: 6, paddingLeft: 16, fontSize: 12, lineHeight: density.lh, listStyle: 'none' }}>
                    {String(it.bullets).split('\n').filter(Boolean).map((b, i) => (
                      <li key={i} style={{ marginBottom: 3, display: 'flex', gap: 6 }}>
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