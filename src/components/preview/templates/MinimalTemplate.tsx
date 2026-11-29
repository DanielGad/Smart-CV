import type { CVData, Theme } from '../../../types/cv.types';
import { densityFor, fontStackFor } from '../shared';

export default function MinimalTemplate({ data, theme }: { data: CVData; theme: Theme }) {
  const { personal, sections, sectionDefs } = data;
  const density = densityFor(theme);

  const sectionLabel = {
    fontSize: 10,
    fontWeight: 600 as const,
    letterSpacing: '0.15em',
    textTransform: 'uppercase' as const,
    color: theme.textMuted,
    marginBottom: 8,
  };

  return (
    <div
      id="cv-preview" // <-- CRITICAL: Added this back so PDF export works
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '12mm 12mm',
        backgroundColor: theme.background,
        fontFamily: fontStackFor(theme),
        color: theme.textPrimary,
        fontSize: 12 * theme.fontScale,
        lineHeight: density.lh,
        boxSizing: 'border-box',
        letterSpacing: theme.letterSpacing === 'wide' ? '0.05em' : 'normal',
      }}
    >
      <header style={{ marginBottom: density.sectionGap * 1.5 }}>
        <h1 style={{ margin: 0, fontSize: 30 * theme.fontScale, fontWeight: 400, color: theme.textPrimary, letterSpacing: '-0.02em' }}>
          {personal.fullName || 'Your Name'}
        </h1>
        {personal.jobTitle && (
          <div style={{ fontSize: 14 * theme.fontScale, color: theme.accent, marginTop: 4, fontWeight: 500 }}>
            {personal.jobTitle}
          </div>
        )}
        
        {/* FIXED: Used a single string join instead of flex gap to prevent overlap */}
        <div style={{ marginTop: 10, fontSize: 11 * theme.fontScale, color: theme.textMuted }}>
          {[personal.email, personal.phone, personal.location, personal.linkedIn, personal.website]
            .filter(Boolean)
            .join('  ·  ')}
        </div>
      </header>

      {personal.summary && (
        <section style={{ marginBottom: density.sectionGap }}>
          <div style={sectionLabel}>About</div>
          <p style={{ fontSize: 12 * theme.fontScale, lineHeight: density.lh, margin: 0 }}>
            {personal.summary}
          </p>
        </section>
      )}

      {sectionDefs.map((def) => {
        const items = sections[def.id] || [];
        if (items.length === 0) return null;

        if (def.renderAs === 'inline') {
          return (
            <section key={def.id} style={{ marginBottom: density.sectionGap }}>
              <div style={sectionLabel}>{def.title}</div>
              <div style={{ fontSize: 12, lineHeight: density.lh }}>
                {items.map((it) => it.name).filter(Boolean).join(' · ')}
              </div>
            </section>
          );
        }

        return (
          <section key={def.id} style={{ marginBottom: density.sectionGap }}>
            <div style={sectionLabel}>{def.title}</div>
            {items.map((it, idx) => (
              <div 
                key={it.id} 
                className="cv-item" 
                style={{ 
                  marginBottom: idx < items.length - 1 ? density.itemGap : 0, 
                  breakInside: 'avoid', 
                  pageBreakInside: 'avoid' 
                }}
              >
                {/* FIXED: Using Grid instead of Flex for better PDF rendering */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, alignItems: 'start' }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>
                    {it.position || it.name || it.degree || ''}
                    {(it.company || it.school || it.issuer) && (
                      <span style={{ fontWeight: 400, color: theme.textMuted }}>
                        {' · '}{it.company || it.school || it.issuer}
                      </span>
                    )}
                  </div>
                  {(it.startDate || it.endDate || it.date) && (
                    <div style={{ fontSize: 11, color: theme.textMuted, whiteSpace: 'nowrap' }}>
                      {it.date || [it.startDate, it.endDate || 'Present'].filter(Boolean).join(' – ')}
                    </div>
                  )}
                </div>
                
                {it.bullets && (
                  <ul style={{ marginTop: 4, paddingLeft: 16, fontSize: 12, lineHeight: density.lh, listStyle: 'none' }}>
                    {String(it.bullets).split('\n').filter(Boolean).map((b, i) => (
                      <li key={i} style={{ marginBottom: 2, display: 'flex', gap: 6 }}>
                        <span>•</span>
                        <span>{b.replace(/^[-•\d.]+\s*/, '')}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {it.details && <div style={{ fontSize: 12, marginTop: 2 }}>{it.details}</div>}
                {it.link && <div style={{ fontSize: 11, color: theme.accent, marginTop: 2 }}>{it.link}</div>}
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}