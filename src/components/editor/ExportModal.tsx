interface Props {
  isOpen: boolean;
  onClose: () => void;
  onClear: () => void;
}

export default function ExportModal({ isOpen, onClose, onClear }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 text-center">
        <div className="text-4xl mb-3">🎉</div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">PDF Downloaded!</h2>
        <p className="text-sm text-gray-600 mb-6">
          Your CV has been saved. Would you like to clear the current data so you can start fresh?
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Keep Data
          </button>
          <button
            onClick={onClear}
            className="flex-1 py-2 px-4 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
          >
            Clear Fields
          </button>
        </div>
      </div>
    </div>
  );
}