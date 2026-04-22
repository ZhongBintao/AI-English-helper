import { Volume2, X } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface WordDrawerProps {
  word: string;
  definition: any;
  onClose: () => void;
  isOpen: boolean;
}

export default function WordDrawer({ word, definition, onClose, isOpen }: WordDrawerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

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

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        console.log('音频播放失败');
      });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-50 max-h-[50vh] overflow-y-auto shadow-2xl animate-slide-up">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h3 className="text-lg font-semibold">{word}</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="px-6 py-4 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-gray-600">{definition.phonetic}</span>
            <button
              onClick={playAudio}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="播放发音"
            >
              <Volume2 size={20} className="text-blue-600" />
            </button>
          </div>

          <div>
            <div className="text-sm font-medium text-gray-700 mb-1">中文释义</div>
            <div className="text-sm text-gray-900">{definition.definition}</div>
          </div>

          <div>
            <div className="text-sm font-medium text-gray-700 mb-1">英文释义</div>
            <div className="text-sm text-gray-900">{definition.englishDefinition}</div>
          </div>

          {definition.collocations && definition.collocations.length > 0 && (
            <div>
              <div className="text-sm font-medium text-gray-700 mb-2">常用搭配</div>
              <div className="space-y-1">
                {definition.collocations.map((collocation: string, index: number) => (
                  <div key={index} className="text-sm text-gray-800 pl-3 border-l-2 border-blue-400">
                    {collocation}
                  </div>
                ))}
              </div>
            </div>
          )}

          {definition.examples && definition.examples.length > 0 && (
            <div>
              <div className="text-sm font-medium text-gray-700 mb-2">例句</div>
              <div className="space-y-2">
                {definition.examples.map((example: string, index: number) => (
                  <div key={index} className="text-sm text-gray-800 italic bg-gray-50 p-3 rounded">
                    {example}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <audio ref={audioRef} src={definition.audioUrl} />
      </div>
    </>
  );
}
