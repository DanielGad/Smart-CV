import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Theme, SectionDef } from '../../types/cv.types';

interface Props {
  data: CVData;
  theme: Theme;
}

const formatMonth = (m: string) => {
  if (!m) return '';
  const [y, mo] = m.split('-');
  return new Date(+y, +mo - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

export default function PdfDocument({ data, theme }: Props) {
  const { personal, sections, sectionDefs } = data;
  
  const isSerif = theme.template === 'executive' || theme.fontFamily === 'serif';
  const font = isSerif ? 'Times-Roman' : 'Helvetica';

  // 1. Define base styles once using StyleSheet.create
  const styles = StyleSheet.create({
    page: { padding: 40, fontFamily: font, fontSize: 10 * theme.fontScale, color: theme.textPrimary, lineHeight: 1.4 },
    name: { fontSize: 24 * theme.fontScale, fontWeight: 'bold', color: theme.accent },
    jobTitle: { fontSize: 12 * theme.fontScale, marginTop: 4 },
    contact: { fontSize: 9 * theme.fontScale, color: theme.textMuted, marginTop: 6 },
    section: { marginBottom: 15 },
    sectionTitle: { fontSize: 11 * theme.fontScale, fontWeight: 'bold', color: theme.accent, textTransform: 'uppercase', marginBottom: 6, borderBottomWidth: 1, borderBottomColor: theme.accent, paddingBottom: 2 },
    itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 },
    itemTitle: { fontWeight: 'bold', fontSize: 11 * theme.fontScale },
    itemDate: { fontSize: 9 * theme.fontScale, color: theme.textMuted },
    itemSub: { fontSize: 10 * theme.fontScale, color: theme.textMuted, marginBottom: 4 },
    bullet: { flexDirection: 'row', marginBottom: 2 },
    bulletPoint: { width: 10, fontSize: 10 * theme.fontScale },
    bulletText: { flex: 1, fontSize: 10 * theme.fontScale },
  });

  // 2. Helper to render a standard section block
  const renderSections = (defs: SectionDef[]) => defs.map((def) => {
    const items = sections[def.id] || [];
    if (items.length === 0) return null;

    return (
      <View key={def.id} style={styles.section}>
        <Text style={styles.sectionTitle}>{def.title}</Text>
        {items.map((it) => (
          <View key={it.id} style={{ marginBottom: 8 }} wrap={false}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>
                {it.position || it.name || it.degree || ''}
                {(it.company || it.school || it.issuer) && ` — ${it.company || it.school || it.issuer}`}
              </Text>
              <Text style={styles.itemDate}>
                {it.date ? formatMonth(it.date) : (it.startDate || it.endDate ? `${formatMonth(it.startDate)} – ${formatMonth(it.endDate) || 'Present'}` : '')}
              </Text>
            </View>
            {it.location && <Text style={styles.itemSub}>{it.location}</Text>}
            {it.bullets && String(it.bullets).split('\n').filter(Boolean).map((b, i) => (
              <View key={i} style={styles.bullet}>
                <Text style={styles.bulletPoint}>•</Text>
                <Text style={styles.bulletText}>{b.replace(/^[-•\d.]+\s*/, '')}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    );
  });

  // ─────────────────────────────────────────────
  // TEMPLATE: SIDEBAR
  // ─────────────────────────────────────────────
  if (theme.template === 'sidebar') {
    const SIDEBAR_IDS = ['skills', 'certifications', 'references'];
    const sidebarDefs = sectionDefs.filter(d => SIDEBAR_IDS.includes(d.id));
    const mainDefs = sectionDefs.filter(d => !SIDEBAR_IDS.includes(d.id));

    return (
      <Document>
        <Page size="A4" style={[styles.page, { padding: 0, flexDirection: 'row' }]}>
          {/* Sidebar */}
          <View style={{ width: '30%', backgroundColor: theme.accent + '15', padding: 20 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.accent, marginBottom: 4 }}>{personal.fullName}</Text>
            <Text style={{ fontSize: 10, color: theme.textMuted, marginBottom: 15 }}>{personal.jobTitle}</Text>
            
            <Text style={{ fontSize: 10, fontWeight: 'bold', color: theme.accent, textTransform: 'uppercase', marginBottom: 4, marginTop: 10 }}>Contact</Text>
            {[personal.email, personal.phone, personal.location, personal.linkedIn, personal.website].filter(Boolean).map((c, i) => (
              <Text key={i} style={{ fontSize: 9, marginBottom: 4 }}>{c}</Text>
            ))}

            {sidebarDefs.map(def => {
              const items = sections[def.id] || [];
              if (items.length === 0) return null;
              return (
                <View key={def.id} style={{ marginTop: 15 }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: theme.accent, textTransform: 'uppercase', marginBottom: 4 }}>{def.title}</Text>
                  {items.map(it => (
                    <View key={it.id} style={{ marginBottom: 6 }}>
                      <Text style={{ fontSize: 9, fontWeight: 'bold' }}>{it.name}</Text>
                      {it.level && <Text style={{ fontSize: 8, color: theme.textMuted }}>{it.level}</Text>}
                      {it.issuer && <Text style={{ fontSize: 8, color: theme.textMuted }}>{it.issuer}</Text>}
                    </View>
                  ))}
                </View>
              );
            })}
          </View>

          {/* Main content */}
          <View style={{ width: '70%', padding: 30 }}>
            {personal.summary && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Profile</Text>
                <Text>{personal.summary}</Text>
              </View>
            )}
            {renderSections(mainDefs)}
          </View>
        </Page>
      </Document>
    );
  }

  // ─────────────────────────────────────────────
  // TEMPLATE: EXECUTIVE
  // ─────────────────────────────────────────────
  if (theme.template === 'executive') {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <View style={{ textAlign: 'center', marginBottom: 20 }}>
            <Text style={{ fontSize: 28, fontWeight: 'bold' }}>{personal.fullName}</Text>
            <Text style={styles.contact}>{[personal.email, personal.phone, personal.location].filter(Boolean).join('  |  ')}</Text>
          </View>
          {personal.summary && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { textAlign: 'center', borderBottomColor: theme.textPrimary, color: theme.textPrimary }]}>Executive Summary</Text>
              <Text style={{ textAlign: 'justify' }}>{personal.summary}</Text>
            </View>
          )}
          {renderSections(sectionDefs)}
        </Page>
      </Document>
    );
  }

  // ─────────────────────────────────────────────
  // TEMPLATE: MODERN
  // ─────────────────────────────────────────────
  if (theme.template === 'modern') {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <View style={{ marginBottom: 20 }}>
            <Text style={styles.name}>{personal.fullName}</Text>
            <Text style={styles.jobTitle}>{personal.jobTitle}</Text>
            <Text style={styles.contact}>{[personal.email, personal.phone, personal.location].filter(Boolean).join('  ·  ')}</Text>
          </View>
          {personal.summary && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { borderBottomWidth: 0 }]}>Profile</Text>
              <Text>{personal.summary}</Text>
            </View>
          )}
          {renderSections(sectionDefs)}
        </Page>
      </Document>
    );
  }

  // ─────────────────────────────────────────────
  // TEMPLATE: MINIMAL & CLASSIC (Default)
  // ─────────────────────────────────────────────
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={{ borderBottomWidth: theme.template === 'minimal' ? 0 : 2, borderBottomColor: theme.accent, paddingBottom: 10, marginBottom: 15 }}>
          <Text style={styles.name}>{personal.fullName || 'Your Name'}</Text>
          {personal.jobTitle && <Text style={styles.jobTitle}>{personal.jobTitle}</Text>}
          <Text style={styles.contact}>
            {[personal.email, personal.phone, personal.location, personal.linkedIn, personal.website].filter(Boolean).join('  ·  ')}
          </Text>
        </View>
        {personal.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text>{personal.summary}</Text>
          </View>
        )}
        {renderSections(sectionDefs)}
      </Page>
    </Document>
  );
}