import dados from "../models/dados.js";
const { pocoes } = dados;

// GET /herois - Listar heróis com filtros
const getAllPocoes = (req, res) => {
  const { id } = req.query;
  let resultado = pocoes;

  if (id) {
    resultado = resultado.filter((i) =>
      i.id.toLowerCase().includes(id.toLowerCase())
    );
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado,
  });
};

const getPocoesById = (req, res) => {
  const id = parseInt(req.params.id);

  const pocao = pocoes.find((b) => b.id === id);

  if (pocao) {
    res.status(200).json(pocao);
  } else {
    res.status(404).json({
      mensagem: "pocao nao encontrado!",
    });
  }
};

// Exportar as funções
export { getAllPocoes, getPocoesById };
