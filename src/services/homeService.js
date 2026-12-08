import api from './api';

/**
 * Busca todos os dados quantitativos necessários para a Home em paralelo
 */
export const getHomeQuantitativeData = async () => {
  const [resMetrics, resColecoes] = await Promise.allSettled([
    api.get('/v2/metrics/general'),
    // Só a faceta interessa: per_page=1 evita trazer a lista de pesquisadores
    api.get('/v2/researcher', { params: { per_page: 1, facets: 'collection' } }),
  ]);

  if (resMetrics.status === 'rejected') throw resMetrics.reason;

  return {
    visaoPrograma: resMetrics.value.data?.data ?? null,
    // Pesquisadores por coleção ({ covered, overlap, items }). Fica nulo se a
    // API ainda não tiver a faceta `collection`: o card mostra só o total.
    colecoes:
      resColecoes.status === 'fulfilled'
        ? (resColecoes.value.data?.facets?.collection ?? null)
        : null,
  };
};

/**
 * Busca sugestões de autocompletar na API v2/suggestion
 */
export const getSecondWordSuggestions = async (term, signal) => {
  const response = await api.get('/v2/suggestion', {
    params: {
      q: term,
      source_type: 'article',
      limit: 10,
    },
    signal,
  });
  return response.data?.data ?? [];
};
