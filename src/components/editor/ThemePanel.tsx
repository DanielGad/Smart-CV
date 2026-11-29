import { type Theme, defaultTheme } from '../../types/cv.types';

interface Props {
  theme: Theme;
  onChange: (t: Theme) => void;
}

const PRESETS: { name: string; colors: Partial<Theme> }[] = [
  { name: 'Classic Navy', colors: { accent: '#1e40af', textPrimary: '#111827' } },
  { name: 'Executive',    colors: { accent: '#0f172a', textPrimary: '#0f172a' } },
  { name: 'Forest',       colors: { accent: '#166534', textPrimary: '#111827' } },
  { name: 'Burgundy',     colors: { accent: '#7f1d1d', textPrimary: '#111827' } },
  { name: 'Monochrome',   colors: { accent: '#374151', textPrimary: '#111827' } },
];

function contrastRatio(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = hex.replace('#', '').match(/../g)!.map((x) => {
      const v = parseInt(x, 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

export default function ThemePanel({ theme, onChange }: Props) {
  const set = <K extends keyof Theme>(k: K, v: Theme[K]) =>
    onChange({ ...theme, [k]: v });

  const lowContrast = contrastRatio(theme.accent, theme.background) < 3;

  return (
    <div className="space-y-5">
      <h3 className="font-semibold text-gray-800">Appearance</h3>

            <div>
        <label className="text-xs font-medium text-gray-500">Template</label>
        <div className="grid grid-cols-3 gap-2 mt-1">
        {(['classic', 'sidebar', 'minimal', 'modern', 'executive'] as const).map((t) => (
            <button
            key={t}
            onClick={() => set('template', t)}
            className={`py-2 rounded-md border text-xs capitalize ${
                theme.template === t ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
            }`}
            >
            {t}
            </button>
        ))}
        </div>
        </div>

      <div>
        <label className="text-xs font-medium text-gray-500">Presets</label>
        <div className="grid grid-cols-5 gap-2 mt-1">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => onChange({ ...theme, ...p.colors })}
              title={p.name}
              className="h-8 rounded-md border-2 border-gray-200 hover:border-gray-400"
              style={{ backgroundColor: p.colors.accent }}
            />
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-gray-500">Accent color</label>
        <div className="flex gap-2 items-center mt-1">
          <input
            type="color"
            value={theme.accent}
            onChange={(e) => set('accent', e.target.value)}
            className="h-9 w-12 rounded border border-gray-300 cursor-pointer"
          />
          <input
            type="text"
            value={theme.accent}
            onChange={(e) => set('accent', e.target.value)}
            className="flex-1 text-sm px-2 py-1.5 border border-gray-300 rounded-md font-mono"
          />
        </div>
        {lowContrast && (
          <p className="text-xs text-amber-600 mt-1">
            ⚠ Low contrast — pick a darker shade for readability
          </p>
        )}
      </div>

      <div>
        <label className="text-xs font-medium text-gray-500">Font</label>
        <div className="grid grid-cols-2 gap-2 mt-1">
          {(['sans', 'serif'] as const).map((f) => (
            <button
              key={f}
              onClick={() => set('fontFamily', f)}
              className={`py-2 rounded-md border text-sm capitalize ${
                theme.fontFamily === f ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
              }`}
              style={{ fontFamily: f === 'sans' ? 'Arial, sans-serif' : 'Georgia, serif' }}
            >
              {f} — Aa Bb Cc
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-gray-500">Section heading</label>
        <div className="grid grid-cols-3 gap-2 mt-1">
          {(['underline', 'bar', 'plain'] as const).map((s) => (
            <button
              key={s}
              onClick={() => set('sectionStyle', s)}
              className={`py-2 rounded-md border text-xs capitalize ${
                theme.sectionStyle === s ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-gray-500">Density</label>
        <div className="grid grid-cols-3 gap-2 mt-1">
          {(['compact', 'normal', 'relaxed'] as const).map((s) => (
            <button
              key={s}
              onClick={() => set('spacing', s)}
              className={`py-2 rounded-md border text-xs capitalize ${
                theme.spacing === s ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="text-xs font-medium text-gray-500">Font Size</label>
          <span className="text-xs text-gray-400">{Math.round(theme.fontScale * 100)}%</span>
        </div>
        <input
          type="range"
          min="0.8"
          max="1.3"
          step="0.05"
          value={theme.fontScale}
          onChange={(e) => set('fontScale', parseFloat(e.target.value))}
          className="w-full accent-blue-600"
        />
      </div>

      {/* NEW: Letter Spacing */}
      <div>
        <label className="text-xs font-medium text-gray-500">Letter Spacing</label>
        <div className="grid grid-cols-2 gap-2 mt-1">
          {(['normal', 'wide'] as const).map((ls) => (
            <button
              key={ls}
              onClick={() => set('letterSpacing', ls)}
              className={`py-2 rounded-md border text-xs capitalize ${
                theme.letterSpacing === ls ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
              }`}
            >
              {ls}
            </button>
          ))}
        </div>
      </div>


      <button
        onClick={() => onChange(defaultTheme)}
        className="text-xs text-gray-500 hover:text-gray-800 underline"
      >
        Reset to defaults
      </button>
    </div>
  );
}