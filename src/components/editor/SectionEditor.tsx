import type { SectionDef, SectionItem } from '../../types/cv.types';

interface Props {
  section: SectionDef;
  items: SectionItem[];
  onChange: (items: SectionItem[]) => void;
  onRenameTitle: (title: string) => void;
  onDeleteSection?: () => void;
}

const uid = () => Math.random().toString(36).slice(2, 10);

export default function SectionEditor({
  section, items, onChange, onRenameTitle, onDeleteSection,
}: Props) {
  const addItem = () => {
  const fields = Array.isArray(section.fields) ? section.fields : [];

  const blank: SectionItem = { id: uid() };
  fields.forEach((f) => (blank[f.key] = ''));

  onChange([...items, blank]);
};

  const updateItem = (id: string, key: string, value: string) =>
    onChange(items.map((it) => (it.id === id ? { ...it, [key]: value } : it)));

  const removeItem = (id: string) => onChange(items.filter((it) => it.id !== id));

  const move = (id: string, dir: -1 | 1) => {
    const idx = items.findIndex((i) => i.id === id);
    if (idx < 0) return;
    const next = [...items];
    const [m] = next.splice(idx, 1);
    next.splice(idx + dir, 0, m);
    onChange(next);
  };

  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-white">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{section.icon}</span>
          {section.isCustom ? (
            <input
              value={section.title}
              onChange={(e) => onRenameTitle(e.target.value)}
              className="font-semibold text-gray-800 bg-transparent border-b border-dashed border-gray-300 focus:outline-none focus:border-blue-500"
            />
          ) : (
            <h3 className="font-semibold text-gray-800">{section.title}</h3>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={addItem}
            className="text-sm px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
            + Add
            </button>
          {section.isCustom && onDeleteSection && (
            <button
              onClick={onDeleteSection}
              className="text-sm px-3 py-1.5 rounded-lg text-red-600 hover:bg-red-50"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {items.length === 0 && (
        <p className="text-sm text-gray-400 py-2">No items yet. Click "Add".</p>
      )}

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={item.id} className="border border-gray-100 rounded-lg p-3 bg-gray-50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-500 font-medium">
                {idx + 1}. {typeof section.itemLabel === 'function'
                ? section.itemLabel(item)
                : (item.title || item.name || item.position || item.degree || 'Item')}
              </span>
              <div className="flex gap-1 text-gray-400">
                <button
                  onClick={() => move(item.id, -1)}
                  disabled={idx === 0}
                  className="px-1.5 hover:text-gray-700 disabled:opacity-30"
                >↑</button>
                <button
                  onClick={() => move(item.id, 1)}
                  disabled={idx === items.length - 1}
                  className="px-1.5 hover:text-gray-700 disabled:opacity-30"
                >↓</button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="px-1.5 text-red-500 hover:text-red-700"
                >✕</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {section.fields.map((f) => (
                <div key={f.key} className={f.span === 2 ? 'col-span-2' : ''}>
                  <label className="block text-xs text-gray-500 mb-0.5">
                    {f.label}{f.required && ' *'}
                  </label>
                  {f.type === 'textarea' ? (
                    <textarea
                      rows={3}
                      value={item[f.key] || ''}
                      onChange={(e) => updateItem(item.id, f.key, e.target.value)}
                      placeholder={f.placeholder}
                      className="w-full text-sm px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : f.type === 'select' ? (
                    <select
                      value={item[f.key] || ''}
                      onChange={(e) => updateItem(item.id, f.key, e.target.value)}
                      className="w-full text-sm px-2 py-1.5 border border-gray-300 rounded-md"
                    >
                      <option value="">—</option>
                      {f.options?.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input
                      type={f.type === 'date' ? 'month' : 'text'}
                      value={item[f.key] || ''}
                      onChange={(e) => updateItem(item.id, f.key, e.target.value)}
                      placeholder={f.placeholder}
                      className="w-full text-sm px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}