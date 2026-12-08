import { useMemo } from 'react';
import { Loader2, AlertCircle, Sparkles } from 'lucide-react';
import {
  computeTermCloudLayout,
  DEFAULT_MAX_TERMS,
  TERM_CLOUD_HEIGHT,
  TERM_CLOUD_WIDTH,
} from './termCloudLayout';

const countFormatter = new Intl.NumberFormat('pt-BR');

// Destaque regional do DESIGN.md: "Bahia" sai em vermelho
const isBahia = (text) => text.trim().toLowerCase() === 'bahia';

/**
 * Nuvem de termos em SVG, com o mesmo layout determinístico do
 * `simcc-front` (`TermCloudSvg`). Aceita os itens de `/lists_word_researcher`
 * (`{ term, among }`) e variações de nome de campo.
 */
export function SimccWordCloud({
  words = [],
  isLoading = false,
  isError = false,
  onWordClick,
  className = '',
  height = 280,
  maxTerms = DEFAULT_MAX_TERMS,
}) {
  const placedTerms = useMemo(() => {
    if (!Array.isArray(words) || words.length === 0) return [];

    const terms = words
      .map((item) => ({
        term: String(item.term || item.name || item.word || item.text || ''),
        frequency: Number(item.among ?? item.weight ?? item.freq ?? item.count ?? item.value ?? 1),
      }))
      .filter((item) => item.term.trim().length > 0 && item.frequency > 0);

    return computeTermCloudLayout(terms, { maxTerms });
  }, [words, maxTerms]);

  // Loading State
  if (isLoading) {
    return (
      <div
        className={`w-full flex flex-col items-center justify-center gap-3 p-6 text-slate-400 select-none ${className}`}
        style={{ minHeight: `${height}px` }}
      >
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
          <Loader2 className="w-5 h-5 text-primary animate-spin" />
        </div>
        <p className="text-xs font-medium text-slate-500 font-display">Carregando competências...</p>
      </div>
    );
  }

  // Error State
  if (isError) {
    return (
      <div
        className={`w-full flex flex-col items-center justify-center gap-2 p-6 text-center select-none ${className}`}
        style={{ minHeight: `${height}px` }}
      >
        <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center text-error">
          <AlertCircle className="w-5 h-5" />
        </div>
        <p className="text-xs font-medium text-slate-600 font-display">
          Não foi possível carregar a nuvem de palavras.
        </p>
      </div>
    );
  }

  // Empty Data State
  if (placedTerms.length === 0) {
    return (
      <div
        className={`w-full flex flex-col items-center justify-center gap-2 p-6 text-center text-slate-400 select-none ${className}`}
        style={{ minHeight: `${height}px` }}
      >
        <Sparkles className="w-6 h-6 text-steel-blue/60" />
        <p className="text-xs font-medium text-slate-500 font-display">
          Nenhuma competência encontrada.
        </p>
      </div>
    );
  }

  const handleSelect = (item) => {
    if (onWordClick) onWordClick(item.label, { text: item.label, value: item.frequency });
  };

  return (
    <div className={`w-full flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox={`0 0 ${TERM_CLOUD_WIDTH} ${TERM_CLOUD_HEIGHT}`}
        role="img"
        aria-label="Nuvem de termos mais frequentes"
        className="h-auto w-full max-w-[560px] font-display"
      >
        {placedTerms.map((item) => (
          <g
            key={item.term}
            transform={`translate(${item.x}, ${item.y}) rotate(${item.rotate})`}
            role={onWordClick ? 'button' : undefined}
            tabIndex={onWordClick ? 0 : undefined}
            aria-label={onWordClick ? `Pesquisar "${item.label}" no SIMCC` : undefined}
            onClick={onWordClick ? () => handleSelect(item) : undefined}
            onKeyDown={
              onWordClick
                ? (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      handleSelect(item);
                    }
                  }
                : undefined
            }
            className={onWordClick ? 'cursor-pointer' : undefined}
          >
            <title>
              {`${item.label} (${countFormatter.format(item.frequency)} ocorrências)${onWordClick ? ' · clique para pesquisar no SIMCC' : ''}`}
            </title>
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={item.fontSize}
              fontWeight={item.fontWeight}
              className={`fill-current capitalize transition-opacity hover:opacity-75 ${
                isBahia(item.label) ? 'text-red-600' : item.colorClass
              }`}
            >
              {item.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default SimccWordCloud;
