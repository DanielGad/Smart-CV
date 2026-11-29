import type { CVData } from '../types/cv.types';

export interface AtsIssue {
  severity: 'high' | 'medium' | 'low';
  message: string;
  fix: string;
}

export interface AtsResult {
  score: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  issues: AtsIssue[];
  breakdown: {
    label: string;
    score: number;
    max: number;
  }[];
  wordCount: number;
}

const WEAK_VERBS = [
  'responsible for', 'worked on', 'helped with', 'assisted with',
  'involved in', 'participated in', 'was tasked with', 'duties included',
  'was responsible', 'tasked with',
];

const ACTION_VERBS = [
  'led', 'built', 'shipped', 'launched', 'designed', 'architected',
  'developed', 'reduced', 'increased', 'improved', 'drove', 'owned',
  'scaled', 'migrated', 'automated', 'delivered', 'created', 'implemented',
  'optimized', 'streamlined', 'cut', 'grew', 'saved', 'managed',
];

const hasNumber = (s: string) => /\d/.test(s);
const startsWithWeak = (s: string) =>
  WEAK_VERBS.some((v) => s.toLowerCase().trimStart().startsWith(v));
const startsWithAction = (s: string) =>
  ACTION_VERBS.some((v) => s.toLowerCase().trimStart().startsWith(v));

const collectBullets = (data: CVData): string[] => {
  const bullets: string[] = [];
  Object.values(data.sections).forEach((items) => {
    items.forEach((it) => {
      if (it.bullets) {
        bullets.push(
          ...String(it.bullets).split('\n').map((b) => b.trim()).filter(Boolean),
        );
      }
    });
  });
  return bullets;
};

const countWords = (data: CVData): number => {
  let text = '';
  const p = data.personal;
  text += [p.fullName, p.jobTitle, p.summary, p.email, p.phone, p.location].join(' ');
  Object.values(data.sections).forEach((items) => {
    items.forEach((it) => {
      text += ' ' + Object.values(it).join(' ');
    });
  });
  return text.split(/\s+/).filter(Boolean).length;
};

export const scoreCV = (data: CVData): AtsResult => {
  const issues: AtsIssue[] = [];
  const breakdown: AtsResult['breakdown'] = [];

  // ── 1. Contact (20) ──
  let contactScore = 20;
  if (!data.personal.email) {
    contactScore -= 8;
    issues.push({ severity: 'high', message: 'Missing email address', fix: 'Add a professional email (firstname.lastname@…)' });
  }
  if (!data.personal.phone) {
    contactScore -= 6;
    issues.push({ severity: 'high', message: 'Missing phone number', fix: 'Recruiters often call first — add your phone' });
  }
  if (!data.personal.location) {
    contactScore -= 4;
    issues.push({ severity: 'medium', message: 'Missing location', fix: 'Add city + country (not full address)' });
  }
  if (!data.personal.linkedIn && !data.personal.website) {
    contactScore -= 2;
    issues.push({ severity: 'low', message: 'No LinkedIn or website', fix: 'Add a LinkedIn URL for credibility' });
  }
  breakdown.push({ label: 'Contact info', score: Math.max(0, contactScore), max: 20 });

  // ── 2. Summary (10) ──
  let summaryScore = 0;
  if (!data.personal.summary) {
    issues.push({ severity: 'high', message: 'No professional summary', fix: 'Write 2–3 sentences highlighting your role + top achievement' });
  } else {
    const s = data.personal.summary.trim();
    const words = s.split(/\s+/).length;
    if (words < 20) {
      summaryScore += 3;
      issues.push({ severity: 'medium', message: 'Summary too short', fix: 'Aim for 30–50 words — say what you do and your biggest win' });
    } else if (words > 120) {
      summaryScore += 6;
      issues.push({ severity: 'medium', message: 'Summary too long', fix: 'Trim to ~50 words — recruiters skim' });
    } else {
      summaryScore += 8;
    }
    if (hasNumber(s)) summaryScore += 2;
    else issues.push({ severity: 'medium', message: 'Summary has no numbers', fix: 'Add one metric (e.g., "reduced churn by 12%")' });
  }
  breakdown.push({ label: 'Summary', score: summaryScore, max: 10 });

  // ── 3. Quantified achievements (25) ──
  const bullets = collectBullets(data);
  let quantifiedScore = 0;
  if (bullets.length === 0) {
    issues.push({ severity: 'high', message: 'No achievement bullets', fix: 'Add bullets under Experience — one achievement per line' });
  } else {
    const quantified = bullets.filter(hasNumber).length;
    const ratio = quantified / bullets.length;
    quantifiedScore = Math.round(ratio * 25);
    if (ratio < 0.5) {
      issues.push({
        severity: 'high',
        message: `Only ${quantified}/${bullets.length} bullets contain numbers`,
        fix: 'Aim for 60%+ quantified. Add %, $, time saved, team size, or scale',
      });
    }
  }
  breakdown.push({ label: 'Quantified impact', score: quantifiedScore, max: 25 });

  // ── 4. Action verbs (15) ──
  let verbsScore = 0;
  if (bullets.length > 0) {
    const weak = bullets.filter(startsWithWeak);
    const action = bullets.filter(startsWithAction);
    const ratio = (bullets.length - weak.length) / bullets.length;
    verbsScore = Math.round(ratio * 15);
    if (weak.length > 0) {
      issues.push({
        severity: 'high',
        message: `${weak.length} bullet(s) start with weak phrasing`,
        fix: 'Replace "Responsible for…" with strong verbs: Led, Built, Reduced, Shipped',
      });
    } else if (action.length < bullets.length * 0.6) {
      issues.push({
        severity: 'medium',
        message: 'Few bullets start with strong action verbs',
        fix: 'Start with: Led, Built, Shipped, Designed, Scaled, Reduced…',
      });
    }
  }
  breakdown.push({ label: 'Action verbs', score: verbsScore, max: 15 });

  // ── 5. Section completeness (15) ──
  let sectionScore = 0;
  if ((data.sections.experience?.length ?? 0) > 0) sectionScore += 7;
  else issues.push({ severity: 'high', message: 'No work experience listed', fix: 'Add at least one experience (internships count)' });
  if ((data.sections.education?.length ?? 0) > 0) sectionScore += 4;
  else issues.push({ severity: 'medium', message: 'No education listed', fix: 'Add your highest degree or certification' });
  if ((data.sections.skills?.length ?? 0) > 0) sectionScore += 4;
  else issues.push({ severity: 'medium', message: 'No skills listed', fix: 'Add 6–12 relevant skills (ATS matches keywords)' });
  breakdown.push({ label: 'Section coverage', score: sectionScore, max: 15 });

  // ── 6. Length / density (15) ──
  // ── 6. Length / density (15) ──
  const words = countWords(data);
  let lengthScore: number;
  if (words < 150) {
    lengthScore = Math.round((words / 150) * 15);
    issues.push({ severity: 'medium', message: 'CV is very sparse', fix: 'Aim for 300–500 words on a 1-page CV' });
  } else if (words > 800) {
    lengthScore = 10;
    issues.push({ severity: 'medium', message: 'CV is long', fix: 'Trim to 1–2 pages — 400–700 words is the sweet spot' });
  } else {
    lengthScore = 15;
  }
  breakdown.push({ label: 'Length', score: lengthScore, max: 15 });

  // ── Total ──
  const score = breakdown.reduce((sum, b) => sum + b.score, 0);
  const grade: AtsResult['grade'] =
    score >= 85 ? 'A' : score >= 70 ? 'B' : score >= 55 ? 'C' : score >= 40 ? 'D' : 'F';

  // Sort issues: high → low
  issues.sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.severity] - order[b.severity];
  });

  return { score, grade, issues, breakdown, wordCount: words };
};