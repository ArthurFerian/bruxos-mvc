import dados from "../models/dados.js";
const { animais } = dados;

// GET /herois - Listar heróis com filtros
const getAllanimais = (req, res) => {
  const { id } = req.query;
  let resultado = animais;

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

const getAnimaisById = (req, res) => {
  const id = parseInt(req.params.id);

  const animal = animais.find((b) => b.id === id);

  if (animal) {
    res.status(200).json(animal);
  } else {
    res.status(404).json({
      mensagem: "animal nao encontrado!",
    });
  }
};

// Exportar as funções
export { getAllanimais, getAnimaisById };
