import type { CVData, Theme, SectionDef } from '../../../types/cv.types';
import {
  densityFor, fontStackFor, formatMonth, dateRange,
} from '../shared';

export default function SidebarTemplate({ data, theme }: { data: CVData; theme: Theme }) {
  const { personal, sections, sectionDefs } = data;
  const density = densityFor(theme);

  // Sections that go in the sidebar
  const SIDEBAR_IDS = new Set(['skills', 'certifications', 'references']);
  const sidebarSections = sectionDefs.filter((d) => SIDEBAR_IDS.has(d.id));
  const mainSections = sectionDefs.filter((d) => !SIDEBAR_IDS.has(d.id));

  const sidebarHeading: React.CSSProperties = {
    color: theme.accent,
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginBottom: 6,
  };

  const mainHeading: React.CSSProperties = {
    color: theme.accent,
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    marginBottom: 8,
    borderBottom: `1.5px solid ${theme.accent}`,
    paddingBottom: 4,
  };

  // ── Render a sidebar section ──
  const renderSidebarSection = (def: SectionDef) => {
    const items = sections[def.id] || [];
    if (items.length === 0) return null;

    if (def.renderAs === 'inline') {
      return (
        <div key={def.id} style={{ marginTop: density.sectionGap }}>
          <div style={sidebarHeading}>{def.title}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {items.map((it) => (
              <span
                key={it.id}
                style={{
                  fontSize: 10,
                  padding: '2px 6px',
                  borderRadius: 3,
                  backgroundColor: theme.accent + '1a',
                  color: theme.textPrimary,
                }}
              >
                {it.name}{it.level ? ` · ${it.level}` : ''}
              </span>
            ))}
          </div>
        </div>
      );
    }

    // Entry-style sidebar section
    return (
      <div key={def.id} style={{ marginTop: density.sectionGap }}>
        <div style={sidebarHeading}>{def.title}</div>
        {items.map((it, idx) => (
          <div key={it.id} className="cv-item" style={{ marginBottom: idx < items.length - 1 ? 6 : 0 }}>
            <div style={{ fontWeight: 600, fontSize: 11 }}>
              {it.name || it.title || it.degree || ''}
            </div>
            {it.issuer && (
              <div style={{ fontSize: 10, color: theme.textMuted }}>{it.issuer}</div>
            )}
            {it.company && (
              <div style={{ fontSize: 10, color: theme.textMuted }}>{it.company}</div>
            )}
            {it.date && (
              <div style={{ fontSize: 10, color: theme.textMuted }}>
                {formatMonth(it.date)}
              </div>
            )}
            {def.id === 'references' && (it.email || it.phone || it.relation) && (
              <div style={{ fontSize: 9, color: theme.textMuted, marginTop: 2, lineHeight: 1.3 }}>
                {[it.email, it.phone, it.relation].filter(Boolean).join(' · ')}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  // ── Render a main-column section ──
  const renderMainSection = (def: SectionDef) => {
    const items = sections[def.id] || [];
    if (items.length === 0) return null;

    return (
      <section key={def.id} style={{ marginBottom: density.sectionGap }}>
        <h2 style={mainHeading}>{def.title}</h2>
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

  // Contact items
  const contactItems = [
    personal.email,
    personal.phone,
    personal.location,
    personal.linkedIn,
    personal.website,
  ].filter(Boolean);

  return (
    <div
      style={{
        width: '210mm',
        minHeight: '297mm',
        backgroundColor: theme.background,
        fontFamily: fontStackFor(theme),
        color: theme.textPrimary,
        fontSize: 12 * theme.fontScale,
        lineHeight: density.lh,
        boxSizing: 'border-box',
        display: 'flex',
        letterSpacing: theme.letterSpacing === 'wide' ? '0.05em' : 'normal',
      }}
    >
      {/* ── Sidebar ── */}
      <aside
        style={{
          width: '68mm',
          padding: '12mm 12mm',
          backgroundColor: theme.accent + '0d',
          borderRight: `1px solid ${theme.accent}33`,
          boxSizing: 'border-box',
          fontSize: 11 * theme.fontScale,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 20 * theme.fontScale, fontWeight: 700, color: theme.accent, lineHeight: 1.15 }}>
          {personal.fullName || 'Your Name'}
        </h1>
        {personal.jobTitle && (
          <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 4 }}>
            {personal.jobTitle}
          </div>
        )}

        {/* Contact */}
        {contactItems.length > 0 && (
          <div style={{ marginTop: density.sectionGap }}>
            <div style={sidebarHeading}>Contact</div>
            <div style={{ color: theme.textPrimary, lineHeight: 1.5, fontSize: 10 }}>
              {contactItems.map((item, i) => (
                <div key={i} style={{ marginBottom: 3, wordBreak: 'break-word' }}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sidebar sections (skills, certs, refs) */}
        {sidebarSections.map(renderSidebarSection)}
      </aside>

      {/* ── Main column ── */}
      <main style={{ flex: 1, padding: '16mm 14mm', boxSizing: 'border-box' }}>
        {personal.summary && (
          <section style={{ marginBottom: density.sectionGap }}>
            <h2 style={mainHeading}>Profile</h2>
            <p style={{ fontSize: 12 * theme.fontScale, lineHeight: density.lh, margin: 0 }}>
              {personal.summary}
            </p>
          </section>
        )}

        {mainSections.map(renderMainSection)}
      </main>
    </div>
  );
}