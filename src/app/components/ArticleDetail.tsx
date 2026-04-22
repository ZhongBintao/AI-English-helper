import { ArrowLeft, Headphones, Pause } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { difficultyColors } from '../data/mockData';
import { getArticleById, getWordDefinition, getSentenceAnalysis } from '../api/client';
import WordDrawer from './WordDrawer';
import SentenceDrawer from './SentenceDrawer';

interface ArticleDetailProps {
  articleId: number;
  onBack: () => void;
}

export default function ArticleDetail({ articleId, onBack }: ArticleDetailProps) {
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedWordData, setSelectedWordData] = useState<any>(null);
  const [selectedSentence, setSelectedSentence] = useState<string | null>(null);
  const [selectedSentenceData, setSelectedSentenceData] = useState<string>('');
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    loadArticle();
  }, [articleId]);

  useEffect(() => {
    return () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
      }
    };
  }, [longPressTimer]);

  const loadArticle = async () => {
    try {
      setLoading(true);
      const data = await getArticleById(articleId);
      setArticle(data);
    } catch (error) {
      console.error('加载文章失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">文章未找到</div>
      </div>
    );
  }

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(() => {
          alert('音频加载失败，请重试');
        });
        setIsPlaying(true);
      }
    }
  };

  const handleWordClick = async (word: string) => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }

    const cleanWord = word.toLowerCase().replace(/[.,;:!?]/g, '');
    try {
      const definition = await getWordDefinition(cleanWord);
      setSelectedWord(cleanWord);
      setSelectedWordData(definition);
    } catch (error) {
      console.error('获取单词定义失败:', error);
    }
  };

  const handleMouseDown = (sentence: string) => {
    const timer = setTimeout(async () => {
      const cleanSentence = sentence.trim();
      try {
        const analysis = await getSentenceAnalysis(cleanSentence);
        setSelectedSentence(cleanSentence);
        setSelectedSentenceData(analysis);
      } catch (error) {
        console.error('获取句子解析失败:', error);
      }
    }, 1000);
    setLongPressTimer(timer);
  };

  const handleMouseUp = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleTouchStart = (sentence: string) => {
    const timer = setTimeout(async () => {
      const cleanSentence = sentence.trim();
      try {
        const analysis = await getSentenceAnalysis(cleanSentence);
        setSelectedSentence(cleanSentence);
        setSelectedSentenceData(analysis);
      } catch (error) {
        console.error('获取句子解析失败:', error);
      }
    }, 1000);
    setLongPressTimer(timer);
  };

  const handleTouchEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const renderContent = () => {
    const paragraphs = article.content.split('\n\n');
    return paragraphs.map((paragraph, pIndex) => {
      const sentences = paragraph.match(/[^.!?]+[.!?]+/g) || [paragraph];
      return (
        <div key={pIndex} className="mb-4">
          {sentences.map((sentence, sIndex) => {
            const words = sentence.split(/(\s+)/);
            return (
              <span
                key={`${pIndex}-${sIndex}`}
                onMouseDown={() => handleMouseDown(sentence)}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={() => handleTouchStart(sentence)}
                onTouchEnd={handleTouchEnd}
                className="inline"
              >
                {words.map((word, wIndex) => {
                  if (/^\s+$/.test(word)) {
                    return <span key={wIndex}>{word}</span>;
                  }

                  const cleanWord = word.toLowerCase().replace(/[.,;:!?]/g, '');
                  const isHighlighted = article.highlightedWords.includes(cleanWord);
                  const color = difficultyColors[article.difficulty as keyof typeof difficultyColors];

                  return (
                    <span
                      key={wIndex}
                      onClick={() => handleWordClick(word)}
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      style={{
                        color: isHighlighted ? color : 'inherit',
                        fontWeight: isHighlighted ? '500' : 'normal',
                      }}
                    >
                      {word}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </div>
      );
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center z-30">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>

        <button
          onClick={toggleAudio}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          {isPlaying ? (
            <Pause size={20} className="text-blue-600" />
          ) : (
            <Headphones size={20} />
          )}
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-6">
        <h1 className="text-2xl font-semibold mb-3">
          {article.title}
        </h1>

        <p className="text-base text-gray-600 mb-4">
          {article.subtitle}
        </p>

        <div className="flex items-center gap-2 mb-2">
          {article.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded text-sm"
              style={{
                backgroundColor: difficultyColors[tag as keyof typeof difficultyColors] || '#9E9E9E',
                color: 'white',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="text-sm text-gray-500 mb-6">
          {article.wordCount}词
        </div>

        <div className="text-base leading-relaxed text-gray-900">
          {renderContent()}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={article.audioUrl}
        onEnded={() => setIsPlaying(false)}
      />

      <WordDrawer
        word={selectedWord || ''}
        definition={selectedWordData}
        onClose={() => {
          setSelectedWord(null);
          setSelectedWordData(null);
        }}
        isOpen={!!selectedWord && !!selectedWordData}
      />

      <SentenceDrawer
        sentence={selectedSentence || ''}
        analysis={selectedSentenceData}
        onClose={() => {
          setSelectedSentence(null);
          setSelectedSentenceData('');
        }}
        isOpen={!!selectedSentence && !!selectedSentenceData}
      />
    </div>
  );
}
