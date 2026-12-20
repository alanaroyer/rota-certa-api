import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", servico: "rota-certa-api" });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});