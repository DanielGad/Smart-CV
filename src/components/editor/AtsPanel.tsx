import type { CVData } from '../../types/cv.types';
import { scoreCV } from '../../utils/atsScorer';

interface Props {
  data: CVData;
}

const GRADE_COLOR = {
  A: { fg: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', bar: '#059669' },
  B: { fg: 'text-blue-700',    bg: 'bg-blue-50',    border: 'border-blue-200',    bar: '#2563eb' },
  C: { fg: 'text-amber-700',   bg: 'bg-amber-50',   border: 'border-amber-200',   bar: '#d97706' },
  D: { fg: 'text-orange-700',  bg: 'bg-orange-50',  border: 'border-orange-200',  bar: '#ea580c' },
  F: { fg: 'text-red-700',     bg: 'bg-red-50',     border: 'border-red-200',     bar: '#dc2626' },
};

const SEVERITY_COLOR = {
  high:   'bg-red-50 border-red-200 text-red-800',
  medium: 'bg-amber-50 border-amber-200 text-amber-800',
  low:    'bg-gray-50 border-gray-200 text-gray-700',
};

const SEVERITY_ICON = { high: '🔴', medium: '🟡', low: '⚪' };

export default function AtsPanel({ data }: Props) {
  const result = scoreCV(data);
  const colors = GRADE_COLOR[result.grade];

  return (
    <div className="space-y-4">
      {/* Score card */}
      <div className={`p-4 rounded-xl border-2 ${colors.border} ${colors.bg}`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-gray-500">ATS Score</div>
            <div className={`text-4xl font-bold ${colors.fg}`}>
              {result.score}<span className="text-xl font-normal">/100</span>
            </div>
            <div className={`text-sm font-medium ${colors.fg}`}>Grade {result.grade}</div>
          </div>
          <div className="text-right text-xs text-gray-600 space-y-0.5">
            <div>{result.wordCount} words</div>
            <div>{result.issues.length} issue{result.issues.length !== 1 ? 's' : ''}</div>
          </div>
        </div>

        {/* Overall bar */}
        <div className="mt-3 h-2 rounded-full bg-white/60 overflow-hidden">
          <div
            className="h-full transition-all duration-500"
            style={{ width: `${result.score}%`, backgroundColor: colors.bar }}
          />
        </div>
      </div>

      {/* Breakdown */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">Breakdown</h4>
        <div className="space-y-2">
          {result.breakdown.map((b) => {
            const pct = Math.round((b.score / b.max) * 100);
            const barColor = pct >= 80 ? '#059669' : pct >= 50 ? '#d97706' : '#dc2626';
            return (
              <div key={b.label}>
                <div className="flex justify-between text-xs text-gray-600 mb-0.5">
                  <span>{b.label}</span>
                  <span className="font-mono">{b.score}/{b.max}</span>
                </div>
                <div className="h-1.5 rounded-full bg-gray-200 overflow-hidden">
                  <div
                    className="h-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: barColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Issues */}
      {result.issues.length > 0 ? (
        <div>
          <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">
            Fixes ({result.issues.length})
          </h4>
          <div className="space-y-2">
            {result.issues.map((issue, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-lg border text-xs ${SEVERITY_COLOR[issue.severity]}`}
              >
                <div className="font-semibold flex items-start gap-1.5">
                  <span>{SEVERITY_ICON[issue.severity]}</span>
                  <span>{issue.message}</span>
                </div>
                <div className="mt-1 pl-5 text-gray-700 leading-snug">{issue.fix}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
          ✅ Your CV passes all checks. Ship it.
        </div>
      )}
    </div>
  );
}