import express from "express";

const app = express();
const port = 3000;

app.use(express.json());
const escolas = [
  { id: 1, nome: "Arruda" },
  { id: 2, nome: "Piero Sassi" },
  { id: 3, nome: "Érico" },
  { id: 4, nome: "Creche" },
];

app.get("/health", (req, res) => {
  res.json({ status: "ok", servico: "rota-certa-api" });
});

app.get("/escolas", (req, res) => {
  res.json(escolas);
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

