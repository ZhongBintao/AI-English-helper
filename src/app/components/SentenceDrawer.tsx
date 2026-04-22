import { X } from 'lucide-react';
import { useEffect } from 'react';

interface SentenceDrawerProps {
  sentence: string;
  analysis: string;
  onClose: () => void;
  isOpen: boolean;
}

export default function SentenceDrawer({ sentence, analysis, onClose, isOpen }: SentenceDrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-50 max-h-[50vh] overflow-y-auto shadow-2xl animate-slide-up">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h3 className="text-lg font-semibold">句子解析</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="px-6 py-4 space-y-4">
          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">原句</div>
            <div className="text-sm text-gray-900 italic bg-blue-50 p-3 rounded">
              {sentence}
            </div>
          </div>

          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">语法解析</div>
            <div className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
              {analysis}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
