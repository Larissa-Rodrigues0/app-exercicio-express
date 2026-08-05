const express = require('express');
const app = express();

app.use(express.json());

let livros = [
  {
    id: 1,
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    disponivel: true
  },
  {
    id: 2,
    titulo: "1984",
    autor: "George Orwell",
    disponivel: true
  }
]


app.get("/livros", (req, res) => {
    res.json(livros);
});

app.post("/livros", (req, res) => {
  const titulo = req.body.titulo;
  const novoLivro = req.body;

  

  livros.push(novoLivro);

  res.json({ mensagem: "Livro adicionado com sucesso", livro: novoLivro });
});



app.delete("/livros/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const livro = livros.find(l => l.id === id);

  if (!livro) {
    return res.status(404).json({ mensagem: "Livro não encontrado" });
  }

  livros = livros.filter(l => l.id !== id);

  res.json({ mensagem: "Livro deletado com sucesso" });
  return res.sendStatus(204);
});

// Servidor rodando na porta 3005
app.listen(3005, () => {
    console.log("Servidor rodando na porta 3005");
})
