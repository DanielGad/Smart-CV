import type { CSSProperties } from 'react';
import type { SectionDef, SectionItem, Theme } from '../../types/cv.types';

export const formatMonth = (m: string) => {
  if (!m) return '';
  const [y, mo] = m.split('-');
  return new Date(+y, +mo - 1).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
};

export const dateRange = (start: string, end: string) => {
  if (!start && !end) return '';
  const s = formatMonth(start);
  const e = end ? formatMonth(end) : 'Present';
  return s ? `${s} – ${e}` : e;
};

export const densityFor = (theme: Theme) =>
  ({
    compact: { sectionGap: 14, itemGap: 8, lh: 1.35 },
    normal:  { sectionGap: 20, itemGap: 12, lh: 1.45 },
    relaxed: { sectionGap: 26, itemGap: 16, lh: 1.55 },
  }[theme.spacing]);

export const fontStackFor = (theme: Theme) =>
  theme.fontFamily === 'serif'
    ? '"Source Serif 4", Georgia, "Times New Roman", serif'
    : 'Inter, Arial, Helvetica, sans-serif';

/** Returns the style object for a section heading (title rendered by the caller). */
export const headingStyle = (theme: Theme): CSSProperties => {
  const base: CSSProperties = {
    color: theme.accent,
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    marginBottom: 8,
  };
  if (theme.sectionStyle === 'underline') {
    return { ...base, borderBottom: `1.5px solid ${theme.accent}`, paddingBottom: 4 };
  }
  if (theme.sectionStyle === 'bar') {
    return { ...base, borderLeft: `4px solid ${theme.accent}`, paddingLeft: 8 };
  }
  return base;
};

/** Renders an "entry" section (experience, education, etc.) */
export const renderEntrySection = (
  def: SectionDef,
  items: SectionItem[],
  theme: Theme,
) => {
  if (items.length === 0) return null;
  const density = densityFor(theme);

  return (
    <section key={def.id} style={{ marginBottom: density.sectionGap }}>
      <h2 style={headingStyle(theme)}>{def.title}</h2>
            {items.map((it, idx) => (
        <div key={it.id} className="cv-item" style={{ marginBottom: idx < items.length - 1 ? density.itemGap : 0, breakInside: 'avoid', 
            pageBreakInside: 'avoid'}}>
          {/* Use flex-start instead of baseline */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: theme.textPrimary, flex: 1 }}>
              {it.position || it.name || it.degree || ''}
              {(it.company || it.school || it.issuer) && (
                <span style={{ fontWeight: 400, color: theme.textMuted }}>
                  {' — '}{it.company || it.school || it.issuer}
                </span>
              )}
            </div>
            {(it.startDate || it.endDate || it.date) && (
              <div style={{ fontSize: 11, color: theme.textMuted, whiteSpace: 'nowrap', flexShrink: 0 }}>
                {it.date ? formatMonth(it.date) : dateRange(it.startDate, it.endDate)}
              </div>
            )}
          </div>

          {/* Make location a standalone block so it doesn't overlap */}
          {it.location && (
            <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>
              {it.location}
            </div>
          )}

          {/* Bullets - add listStyle: none to fix the "2" jumping up */}
          {it.bullets && (
            <ul style={{ marginTop: 4, paddingLeft: 18, fontSize: 12, lineHeight: density.lh, color: theme.textPrimary, listStyle: 'none' }}>
              {String(it.bullets)
                .split('\n')
                .filter(Boolean)
                .map((b, i) => (
                  <li key={i} style={{ marginBottom: 2, display: 'flex', gap: 6 }}>
                    <span style={{ color: theme.textMuted }}>•</span>
                    <span>{b.replace(/^[-•\d.]+\s*/, '')}</span>
                  </li>
                ))}
            </ul>
          )}

          {it.details && (
            <div style={{ fontSize: 12, color: theme.textPrimary, marginTop: 2 }}>{it.details}</div>
          )}

          {it.link && (
            <div style={{ fontSize: 11, color: theme.accent, marginTop: 2 }}>{it.link}</div>
          )}

          {def.id === 'references' && (it.email || it.phone) && (
            <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>
              {[it.email, it.phone, it.relation].filter(Boolean).join(' · ')}
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

/** Renders an "inline" section (skills as pills) */
export const renderInlineSection = (
  def: SectionDef,
  items: SectionItem[],
  theme: Theme,
) => {
  if (items.length === 0) return null;
  const density = densityFor(theme);

  return (
    <section key={def.id} style={{ marginBottom: density.sectionGap }}>
      <h2 style={headingStyle(theme)}>{def.title}</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {items.map((it) => (
          <span
            key={it.id}
            style={{
              fontSize: 12,
              padding: '2px 8px',
              borderRadius: 4,
              backgroundColor: theme.accent + '14',
              color: theme.textPrimary,
            }}
          >
            {it.name}
            {it.level ? ` · ${it.level}` : ''}
          </span>
        ))}
      </div>
    </section>
  );
};