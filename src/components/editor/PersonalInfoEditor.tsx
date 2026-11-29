import type { PersonalInfo } from '../../types/cv.types';

interface Props {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

type Field = {
  key: keyof PersonalInfo;
  label: string;
  type?: string;
  span?: 1 | 2;
  placeholder?: string;
};

const FIELDS: Field[] = [
  { key: 'fullName', label: 'Full Name',      type: 'text',  span: 2, placeholder: 'Jane Doe' },
  { key: 'jobTitle', label: 'Job Title',      type: 'text',  span: 2, placeholder: 'Senior Software Engineer' },
  { key: 'email',    label: 'Email',          type: 'email', span: 1, placeholder: 'jane@example.com' },
  { key: 'phone',    label: 'Phone',          type: 'tel',   span: 1, placeholder: '+1 234 567 890' },
  { key: 'location', label: 'Location',       type: 'text',  span: 1, placeholder: 'Lagos, NG' },
  { key: 'linkedIn', label: 'LinkedIn',       type: 'text',  span: 1, placeholder: 'linkedin.com/in/jane' },
  { key: 'website',  label: 'Website',        type: 'text',  span: 2, placeholder: 'janedoe.dev' },
];

export default function PersonalInfoEditor({ data, onChange }: Props) {
  const set = (key: keyof PersonalInfo, value: string) =>
    onChange({ ...data, [key]: value });

  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-white">
      <h3 className="font-semibold text-gray-800 mb-3">👤 Personal Information</h3>

      <div className="grid grid-cols-2 gap-2">
        {FIELDS.map((f) => (
          <div key={f.key} className={f.span === 2 ? 'col-span-2' : ''}>
            <label className="block text-xs text-gray-500 mb-0.5">{f.label}</label>
            <input
              type={f.type ?? 'text'}
              value={data[f.key]}
              onChange={(e) => set(f.key, e.target.value)}
              placeholder={f.placeholder}
              className="w-full text-sm px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        ))}

        <div className="col-span-2">
          <label className="block text-xs text-gray-500 mb-0.5">
            Professional Summary{' '}
            <span className="text-gray-400">(2–3 sentences, include a number)</span>
          </label>
          <textarea
            rows={3}
            value={data.summary}
            onChange={(e) => set('summary', e.target.value)}
            placeholder="Senior engineer with 6+ years building payments systems. Led a migration that cut latency by 40%."
            className="w-full text-sm px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
}