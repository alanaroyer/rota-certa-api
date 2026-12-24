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

const alunos = [
  {
    id: 1,
    nome: "Aluno Exemplo Um",
    escolaId: 1,
    responsavel: "Responsável Exemplo",
    telefoneResponsavel: "54999990001",
    turno: "manha",
    valorMensalidade: 250,
    dataInicio: "2026-02-04",
    status: "ativo",
  },
  {
    id: 2,
    nome: "Aluno Exemplo Dois",
    escolaId: 2,
    responsavel: "Responsável Exemplo",
    telefoneResponsavel: "54999990001",
    turno: "tarde",
    valorMensalidade: 230,
    dataInicio: "2026-02-18",
    status: "ativo",
  },
];

const mensalidades: {
  id: number;
  alunoId: number;
  valor: number;
  vencimento: string;
  status: string;
}[] = [];

app.get("/health", (req, res) => {
  res.json({ status: "ok", servico: "rota-certa-api" });
});

app.get("/escolas", (req, res) => {
  res.json(escolas);
});

app.get("/escolas/:id", (req, res) => {
  const id = Number(req.params.id);
  const escola = escolas.find((item) => item.id === id);

  if (!escola) {
    return res.status(404).json({ erro: "Escola não encontrada" });
  }

  return res.json(escola);
});

app.post("/escolas", (req, res) => {
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ erro: "O nome da escola é obrigatório" });
  }

  const novaEscola = {
    id: escolas.length + 1,
    nome,
  };

  escolas.push(novaEscola);

  return res.status(201).json(novaEscola);
});

app.put("/escolas/:id", (req, res) => {
  const id = Number(req.params.id);
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ erro: "O nome da escola é obrigatório" });
  }

  const escola = escolas.find((item) => item.id === id);

  if (!escola) {
    return res.status(404).json({ erro: "Escola não encontrada" });
  }

  escola.nome = nome;

  return res.json(escola);
});

app.delete("/escolas/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = escolas.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: "Escola não encontrada" });
  }

  escolas.splice(indice, 1);

  return res.status(204).send();
});

app.get("/alunos", (req, res) => {
  res.json(alunos);
});

app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  return res.json(aluno);
});

app.post("/alunos", (req, res) => {
  const {
    nome,
    escolaId,
    responsavel,
    telefoneResponsavel,
    turno,
    valorMensalidade,
    dataInicio,
  } = req.body;

  if (!nome || !escolaId || !responsavel || !valorMensalidade || !dataInicio) {
    return res.status(400).json({
      erro: "Nome, escola, responsável, mensalidade e data de início são obrigatórios",
    });
  }

  const escola = escolas.find((item) => item.id === escolaId);

  if (!escola) {
    return res.status(400).json({ erro: "Escola informada não existe" });
  }

  const novoAluno = {
    id: alunos.length + 1,
    nome,
    escolaId,
    responsavel,
    telefoneResponsavel,
    turno,
    valorMensalidade,
    dataInicio,
    status: "ativo",
  };

  alunos.push(novoAluno);

  return res.status(201).json(novoAluno);
});

app.put("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const {
    nome,
    escolaId,
    responsavel,
    telefoneResponsavel,
    turno,
    valorMensalidade,
    dataInicio,
    status,
  } = req.body;

  if (escolaId) {
    const escola = escolas.find((item) => item.id === escolaId);

    if (!escola) {
      return res.status(400).json({ erro: "Escola informada não existe" });
    }
  }

  if (nome) aluno.nome = nome;
  if (escolaId) aluno.escolaId = escolaId;
  if (responsavel) aluno.responsavel = responsavel;
  if (telefoneResponsavel) aluno.telefoneResponsavel = telefoneResponsavel;
  if (turno) aluno.turno = turno;
  if (valorMensalidade) aluno.valorMensalidade = valorMensalidade;
  if (dataInicio) aluno.dataInicio = dataInicio;
  if (status) aluno.status = status;

  return res.json(aluno);
});

app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = alunos.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  alunos.splice(indice, 1);

  return res.status(204).send();
});

app.post("/alunos/:id/mensalidades", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const novaMensalidade = {
    id: mensalidades.length + 1,
    alunoId: aluno.id,
    valor: aluno.valorMensalidade,
    vencimento: aluno.dataInicio,
    status: "pendente",
  };

  mensalidades.push(novaMensalidade);

  return res.status(201).json(novaMensalidade);
});

app.get("/mensalidades", (req, res) => {
  res.json(mensalidades);
});

app.put("/mensalidades/:id/pagar", (req, res) => {
  const id = Number(req.params.id);
  const mensalidade = mensalidades.find((item) => item.id === id);

  if (!mensalidade) {
    return res.status(404).json({ erro: "Mensalidade não encontrada" });
  }

  mensalidade.status = "paga";

  return res.json(mensalidade);
});

app.get("/responsaveis/:telefone/total", (req, res) => {
  const telefone = req.params.telefone;
  const alunosDaFamilia = alunos.filter(
    (item) => item.telefoneResponsavel === telefone
  );

  const total = alunosDaFamilia.reduce(
    (soma, aluno) => soma + aluno.valorMensalidade,
    0
  );

  return res.json({
    responsavel: alunosDaFamilia[0]?.responsavel,
    telefoneResponsavel: telefone,
    quantidadeAlunos: alunosDaFamilia.length,
    totalMensalidades: total,
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

