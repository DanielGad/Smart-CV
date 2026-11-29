import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  type CVData, initialCVData, type Theme, defaultTheme,
  type PersonalInfo, type SectionDef, type SectionItem,
  defaultSections,
} from '../types/cv.types';
import PersonalInfoEditor from '../components/editor/PersonalInfoEditor';
import SectionEditor from '../components/editor/SectionEditor';
import ThemePanel from '../components/editor/ThemePanel';
import CVPreview from '../components/preview/CVPreview';
import ExportModal from '../components/editor/ExportModal';
import { generatePDF } from '../utils/pdfGenerator';

const uid = () => Math.random().toString(36).slice(2, 10);

const loadSaved = (): { data: CVData; theme: Theme } => {
  try {
    const raw = localStorage.getItem('cv-builder');
    if (raw) {
      const parsed = JSON.parse(raw);
      const data: CVData = parsed.data ?? initialCVData;

      if (Array.isArray(data.sectionDefs)) {
        data.sectionDefs = data.sectionDefs
          .map((saved) => {
            const base = defaultSections.find((d) => d.id === saved.id);
            if (base) {
              return { ...base };
            }
            return {
              ...saved,
              itemLabel: (i: SectionItem) => i.title || 'New item',
            } as SectionDef;
          })
          .filter((d) => Array.isArray(d.fields) && d.fields.length > 0);
      } else {
        data.sectionDefs = defaultSections;
      }

      data.sections = data.sections ?? {};
      data.sectionDefs.forEach((d) => {
        if (!Array.isArray(data.sections[d.id])) data.sections[d.id] = [];
      });

      return {
        data,
        theme: { ...defaultTheme, ...(parsed.theme ?? {}) },
      };
    }
  } catch { /* ignore corrupt */ }
  return { data: initialCVData, theme: defaultTheme };
};

export default function BuilderPage() {
  const navigate = useNavigate();

  // Set page title
  useEffect(() => {
    document.title = 'Smart CV | Build a CV that gets you hired';
  }, []);

  const [data, setData] = useState<CVData>(() => loadSaved().data);
  const [theme, setTheme] = useState<Theme>(() => loadSaved().theme);
  const [exporting, setExporting] = useState(false);
  const [tab, setTab] = useState<'content' | 'design' | 'ats'>('content');
  const [showExportModal, setShowExportModal] = useState(false);

  const handleClearData = () => {
    setData(initialCVData);
    setTheme(defaultTheme);
    localStorage.removeItem('cv-builder');
    setShowExportModal(false);
  };

  // Persist
  useEffect(() => {
    const id = setTimeout(() => {
      localStorage.setItem('cv-builder', JSON.stringify({ data, theme }));
    }, 500);
    return () => clearTimeout(id);
  }, [data, theme]);

  const updatePersonal = (personal: PersonalInfo) =>
    setData((d) => ({ ...d, personal }));

  const updateSectionItems = (id: string, items: SectionItem[]) =>
    setData((d) => ({ ...d, sections: { ...d.sections, [id]: items } }));

  const addCustomSection = () => {
    const def: SectionDef = {
      id: `custom-${uid()}`,
      title: 'Custom Section',
      icon: '📌',
      isCustom: true,
      renderAs: 'entry',
      itemLabel: (i) => i.title || 'New item',
      fields: [
        { key: 'title',   label: 'Title',   type: 'text', span: 2, placeholder: 'Award, publication, volunteer role…' },
        { key: 'date',    label: 'Date',    type: 'date' },
        { key: 'details', label: 'Details', type: 'textarea', span: 2 },
      ],
    };
    setData((d) => ({
      ...d,
      sectionDefs: [...d.sectionDefs, def],
      sections: { ...d.sections, [def.id]: [] },
    }));
  };

  const renameSection = (id: string, title: string) =>
    setData((d) => ({
      ...d,
      sectionDefs: d.sectionDefs.map((s) => (s.id === id ? { ...s, title } : s)),
    }));

  const deleteSection = (id: string) =>
    setData((d) => ({
      ...d,
      sectionDefs: d.sectionDefs.filter((s) => s.id !== id),
      sections: Object.fromEntries(
        Object.entries(d.sections).filter(([k]) => k !== id)
      ),
    }));

  const moveSection = (id: string, dir: -1 | 1) =>
    setData((d) => {
      const idx = d.sectionDefs.findIndex((s) => s.id === id);
      if (idx < 0) return d;
      const next = [...d.sectionDefs];
      const [m] = next.splice(idx, 1);
      next.splice(idx + dir, 0, m);
      return { ...d, sectionDefs: next };
    });

  const handleExport = async () => {
    setExporting(true);
    try {
      await generatePDF('cv-preview', `${data.personal.fullName || 'cv'}.pdf`);
      setShowExportModal(true);
    } catch (e) {
      console.error(e);
      alert('Export failed. Try again.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Branded Header with Back to Home */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              title="Back to Home"
            >
              <img src="/assets/gad-logo.png" alt="Gadhub" className="h-7 w-7 object-contain" />
              <h1 className="text-xl font-bold text-gray-800">Smart</h1>
            </button>
            <span className="text-gray-300 hidden sm:inline">/</span>
            <span className="text-sm font-medium text-gray-500 hidden sm:inline">CV Builder</span>
          </div>

          <button
            onClick={handleExport}
            disabled={exporting}
            className="px-5 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 text-sm font-medium"
          >
            {exporting ? 'Exporting…' : 'Download PDF'}
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor */}
        <div>
          <div className="flex gap-1 mb-4 bg-white rounded-lg p-1 shadow-sm w-fit">
            <button
              onClick={() => setTab('content')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                tab === 'content' ? 'bg-blue-600 text-white' : 'text-gray-600'
              }`}
            >
              Content
            </button>
            <button
              onClick={() => setTab('design')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                tab === 'design' ? 'bg-blue-600 text-white' : 'text-gray-600'
              }`}
            >
              Design
            </button>
          </div>

          {tab === 'content' ? (
            <div className="space-y-4">
              <PersonalInfoEditor data={data.personal} onChange={updatePersonal} />

              {data.sectionDefs.map((def, idx) => (
                <div key={def.id} className="relative">
                  <div className="absolute -left-2 top-4 flex flex-col gap-0.5 z-10">
                    <button
                      onClick={() => moveSection(def.id, -1)}
                      disabled={idx === 0}
                      className="w-5 h-5 text-xs text-gray-400 hover:text-gray-700 disabled:opacity-20"
                      title="Move up"
                    >▲</button>
                    <button
                      onClick={() => moveSection(def.id, 1)}
                      disabled={idx === data.sectionDefs.length - 1}
                      className="w-5 h-5 text-xs text-gray-400 hover:text-gray-700 disabled:opacity-20"
                      title="Move down"
                    >▼</button>
                  </div>
                  <SectionEditor
                    section={def}
                    items={data.sections[def.id] || []}
                    onChange={(items) => updateSectionItems(def.id, items)}
                    onRenameTitle={(t) => renameSection(def.id, t)}
                    onDeleteSection={def.isCustom ? () => deleteSection(def.id) : undefined}
                  />
                </div>
              ))}

              <button
                onClick={addCustomSection}
                className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                + Add custom section
              </button>
            </div>
          ) : (
            <div className="border border-gray-200 rounded-xl p-4 bg-white">
              <ThemePanel theme={theme} onChange={setTheme} />
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="overflow-auto max-h-[calc(100vh-6rem)] bg-gray-200 p-4 rounded-xl">
            <div
              className="mx-auto shadow-2xl origin-top"
              style={{
                width: '210mm',
                transform: 'scale(0.72)',
                transformOrigin: 'top left',
                marginRight: '-28%',
                marginBottom: '-28%',
              }}
            >
              <CVPreview data={data} theme={theme} />
            </div>
          </div>
        </div>
      </div>

      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onClear={handleClearData}
      />
    </div>
  );
}