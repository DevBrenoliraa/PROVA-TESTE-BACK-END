const urlApi = 'http://localhost:3000/api/produtos';

const carregarProdutos = () => {
  return fetch(urlApi)
    .then(res => {
      if (!res.ok) {
        throw new Error('Falha na requisição');
      }
      if (res.status === 404) {
        throw new Error('Nenhum resultado encontrado');
      }
      return res.json();
    })
    .catch(error => {
      console.error('Erro ao carregar produtos:', error);
      throw error; 
    });
};