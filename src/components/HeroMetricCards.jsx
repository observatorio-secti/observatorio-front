import { instituicoes } from '../constants/home-links';

// Rótulos de exibição das coleções conhecidas; as demais usam o nome da API
const ROTULOS_COLECOES = {
  simcc: 'Instituições parceiras',
  fomento: 'Bolsistas FAPESB',
};

function TooltipPesquisadores({ colecoes }) {
  const itens = colecoes?.items?.filter((item) => item.count > 0) ?? [];

  if (itens.length === 0) {
    return 'Profissionais com base no currículo Lattes vinculado.';
  }

  const overlap = colecoes.overlap ?? 0;

  return (
    <div className="text-left">
      <p className="mb-1.5 text-slate-300">Pesquisadores por origem do cadastro:</p>
      <ul className="flex flex-col gap-1">
        {itens.map((item) => (
          <li key={item.value} className="flex justify-between gap-3">
            <span>{ROTULOS_COLECOES[item.value] ?? item.label}</span>
            <span className="font-bold tabular-nums">{item.count.toLocaleString('pt-BR')}</span>
          </li>
        ))}
      </ul>
      {overlap > 0 && (
        <p className="mt-2 pt-2 border-t border-white/15 text-slate-300 leading-snug">
          <span className="font-bold text-white tabular-nums">{overlap.toLocaleString('pt-BR')}</span>{' '}
          {overlap === 1 ? 'está' : 'estão'} em mais de um grupo e{' '}
          {overlap === 1 ? 'entra' : 'entram'} uma só vez no total, por isso a soma passa dele.
        </p>
      )}
    </div>
  );
}

export function HeroMetricCards({ data, loading = false }) {
  // Skeleton quando carregando
  if (loading || !data) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-end mt-8 lg:mt-0">
        <div className="w-full sm:w-[190px] h-40 bg-slate-100 animate-pulse rounded-[20px] shadow-sm"></div>
        <div className="w-full sm:w-[190px] h-40 bg-slate-100 animate-pulse rounded-[20px] shadow-sm"></div>
        <div className="w-full sm:w-[190px] h-40 bg-slate-100 animate-pulse rounded-[20px] shadow-sm"></div>
      </div>
    );
  }

  const vp = data.visaoPrograma;
  const totalProducoes = vp
    ? (vp.articles ?? vp.article ?? 0) +
      (vp.books ?? vp.book ?? 0) +
      (vp.book_chapters ?? vp.book_chapter ?? 0) +
      (vp.work_in_event ?? 0) +
      (vp.patents ?? vp.patent ?? 0) +
      (vp.software ?? 0) +
      (vp.brands ?? vp.brand ?? 0)
    : 0;

  const totalPesquisadores = vp ? (vp.researchers ?? vp.researcher ?? 0) : 0;

  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-end mt-8 lg:mt-0">
      {/* Card 1: Instituições */}
      <div className="relative hover:z-10 focus-within:z-10 bg-white/90 backdrop-blur-md border border-blue-50 p-6 rounded-[20px] flex flex-col items-center justify-center min-w-[190px] flex-1 sm:flex-none shadow-2xl shadow-blue-900/5 transition-transform duration-300 hover:scale-105 hover:border-blue-200">
        <span className="material-symbols-outlined text-[36px] mb-2 text-blue-600">account_balance</span>
        <h4 className="text-3xl font-extrabold mb-3 text-[#0f4c64]">{instituicoes.length}</h4>

        <div className="relative group flex items-center justify-center w-full">
          <button
            onClick={() => {
              const element = document.getElementById('instituicoes');
              if (element) {
                const y = element.getBoundingClientRect().top + window.scrollY - 64;
                window.scrollTo({ top: y, behavior: 'smooth' });
              }
            }}
            className="bg-blue-700 hover:bg-blue-800 text-white px-3 py-2 rounded-xl text-[11px] font-bold transition-colors shadow-md flex items-center gap-1.5 hover:-translate-y-1 duration-300 text-center"
          >
            Instituições Integradas
            <span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-y-1">arrow_downward</span>
          </button>

          <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none w-[200px] bg-slate-800 text-white text-xs rounded-lg py-2 px-3 text-center z-50 shadow-lg font-normal">
            Universidades, Institutos Federais e Centros de Pesquisa parceiros.
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
          </div>
        </div>
      </div>

      {/* Card 2 (MEIO): Pesquisadores Ativos */}
      <div className="relative hover:z-10 focus-within:z-10 bg-white/90 backdrop-blur-md border border-blue-50 p-6 rounded-[20px] flex flex-col items-center justify-center min-w-[190px] flex-1 sm:flex-none shadow-2xl shadow-blue-900/5 transition-transform duration-300 hover:scale-105 hover:border-blue-200">
        <span className="material-symbols-outlined text-[36px] mb-2 text-blue-600">person_search</span>
        <h4 className="text-3xl font-extrabold mb-1 text-[#0f4c64]">{totalPesquisadores.toLocaleString('pt-BR')}</h4>

        <div className="relative group flex items-center justify-center gap-1 mt-1 cursor-help">
          <p className="text-xs text-slate-500 font-bold text-center leading-tight">Pesquisadores <br />Ativos</p>
          <span className="material-symbols-outlined text-[14px] text-slate-400 group-hover:text-blue-600 transition-colors">info</span>

          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none w-[250px] bg-slate-800 text-white text-xs rounded-lg py-2 px-3 text-center z-50 shadow-lg font-normal">
            <TooltipPesquisadores colecoes={data.colecoes} />
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
          </div>
        </div>
      </div>

      {/* Card 3: Produções Cadastradas */}
      <div className="relative hover:z-10 focus-within:z-10 bg-white/90 backdrop-blur-md border border-blue-50 p-6 rounded-[20px] flex flex-col items-center justify-center min-w-[190px] flex-1 sm:flex-none shadow-2xl shadow-blue-900/5 transition-transform duration-300 hover:scale-105 hover:border-blue-200">
        <span className="material-symbols-outlined text-[36px] mb-2 text-blue-600">science</span>
        <h4 className="text-3xl font-extrabold mb-1 text-[#0f4c64]">{totalProducoes.toLocaleString('pt-BR')}</h4>

        <div className="relative group flex items-center justify-center gap-1 mt-1 cursor-help">
          <p className="text-xs text-slate-500 font-bold text-center leading-tight">Produções <br />Cadastradas</p>
          <span className="material-symbols-outlined text-[14px] text-slate-400 group-hover:text-blue-600 transition-colors">info</span>

          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none w-[220px] bg-slate-800 text-white text-xs rounded-lg py-2 px-3 text-center z-50 shadow-lg font-normal">
            Soma total absoluta contemplando: artigos, livros, capítulos, trabalhos em eventos, patentes, softwares e marcas.
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroMetricCards;
