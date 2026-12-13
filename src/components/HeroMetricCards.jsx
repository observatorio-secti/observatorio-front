import { instituicoes } from '../constants/home-links';

// Contagens por origem do cadastro de pesquisadores (faceta `collection` da API)
function contarColecao(colecoes, valor) {
  const item = colecoes?.items?.find((item) => item.value === valor);
  return item ? item.count : null;
}

function formatarContagem(valor) {
  return valor == null ? '—' : valor.toLocaleString('pt-BR');
}

export function HeroMetricCards({ data, loading = false }) {
  // Skeleton quando carregando
  if (loading || !data) {
    return (
      <div className="w-full">
        <div className="mx-auto mb-3 h-4 w-44 bg-slate-100 animate-pulse rounded"></div>
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-40 bg-slate-100 animate-pulse rounded-[20px] shadow-sm"></div>
          ))}
        </div>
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
  const bolsistasFapesb = contarColecao(data.colecoes, 'fomento');
  const instituicoesParceiras = contarColecao(data.colecoes, 'simcc');
  const sobreposicao = data.colecoes?.overlap ?? 0;

  return (
    <div className="w-full">
      {/* Legenda do total de pesquisadores, acima dos dois cards de origem */}
      <div className="relative group mx-auto mb-3 flex w-max max-w-full items-center justify-center gap-1.5 text-xs font-semibold text-slate-500 cursor-help">
        <span>Total de pesquisadores:</span>
        <span className="font-extrabold text-[#0f4c64] tabular-nums">{formatarContagem(totalPesquisadores)}</span>
        <span className="material-symbols-outlined text-[15px] text-slate-400 group-hover:text-blue-600 transition-colors">info</span>

        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none w-[220px] bg-slate-800 text-white text-xs rounded-lg py-2 px-3 text-center z-50 shadow-lg font-normal">
          {sobreposicao > 0
            ? `${sobreposicao.toLocaleString('pt-BR')} pesquisadores aparecem em mais de uma origem e são contados uma única vez no total.`
            : 'Profissionais com base no currículo Lattes vinculado.'}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
        </div>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Card 1: Pesquisadores de instituições parceiras */}
        <div className="relative hover:z-10 focus-within:z-10 bg-white/90 backdrop-blur-md border border-blue-50 p-6 rounded-[20px] flex flex-col items-center justify-center shadow-2xl shadow-blue-900/5 transition-transform duration-300 hover:scale-105 hover:border-blue-200">
          <span className="material-symbols-outlined text-[36px] mb-2 text-blue-600">groups</span>
          <h4 className="text-3xl font-extrabold mb-1 text-[#0f4c64]">{formatarContagem(instituicoesParceiras)}</h4>

          <p className="text-[10px] uppercase tracking-wide text-slate-400 font-semibold">Pesquisadores</p>
          <p className="text-xs text-slate-500 font-bold text-center leading-tight">Instituições parceiras</p>
        </div>

        {/* Card 2: Pesquisadores bolsistas FAPESB */}
        <div className="relative hover:z-10 focus-within:z-10 bg-white/90 backdrop-blur-md border border-blue-50 p-6 rounded-[20px] flex flex-col items-center justify-center shadow-2xl shadow-blue-900/5 transition-transform duration-300 hover:scale-105 hover:border-blue-200">
          <span className="material-symbols-outlined text-[36px] mb-2 text-blue-600">school</span>
          <h4 className="text-3xl font-extrabold mb-1 text-[#0f4c64]">{formatarContagem(bolsistasFapesb)}</h4>

          <p className="text-[10px] uppercase tracking-wide text-slate-400 font-semibold">Pesquisadores</p>
          <p className="text-xs text-slate-500 font-bold text-center leading-tight">Bolsistas FAPESB</p>
        </div>

        {/* Card 3: Instituições */}
        <div className="relative hover:z-10 focus-within:z-10 bg-white/90 backdrop-blur-md border border-blue-50 p-6 rounded-[20px] flex flex-col items-center justify-center shadow-2xl shadow-blue-900/5 transition-transform duration-300 hover:scale-105 hover:border-blue-200">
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

        {/* Card 4: Produções Cadastradas */}
        <div className="relative hover:z-10 focus-within:z-10 bg-white/90 backdrop-blur-md border border-blue-50 p-6 rounded-[20px] flex flex-col items-center justify-center shadow-2xl shadow-blue-900/5 transition-transform duration-300 hover:scale-105 hover:border-blue-200">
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
    </div>
  );
}

export default HeroMetricCards;
