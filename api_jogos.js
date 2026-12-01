const express = require('express');
const cors = require('cors');

// Criando a aplicação Express
const app = express();

// Definindo a porta
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Array de jogos
let jogos = [
    { id: 1, nome: "The Witcher 3", valor: 199.90 },
    { id: 2, nome: "GTA V", valor: 299.90 }
];

// Rota principal
app.get('/', (req, res) => {
    res.json({
        mensagem: "API de Jogos - Turma Web/Mobile",
        endpoints: {
            "GET /api/jogos": "Listar todos os jogos",
            "GET /api/jogos/:id": "Buscar jogo por ID",
            "POST /api/jogos": "Cadastrar jogo",
            "PUT /api/jogos/:id": "Atualizar jogo",
            "DELETE /api/jogos/:id": "Excluir jogo"
        }
    });
});

// READ - LISTAR TODOS OS JOGOS
app.get('/api/jogos', (req, res) => {

    res.status(200).json({
        total: jogos.length,
        dados: jogos
    });

});

// READ - BUSCAR JOGO POR ID
app.get('/api/jogos/:id', (req, res) => {

    const id = parseInt(req.params.id);
    const jogo = jogos.find(a => a.id === id);

    if (!jogo) {
        return res.status(404).json({
            erro: "Jogo não encontrado."
        });
    }

    res.status(200).json(jogo);

});

// CREATE - CADASTRAR NOVO JOGO
app.post('/api/jogos', (req, res) => {

    let body = req.body;

    if (typeof body === 'string') {
        try {
            body = JSON.parse(body);
        } catch (e) {
            return res.status(400).json({
                erro: "Formato JSON inválido no corpo da requisição."
            });
        }
    }

    const { nome, valor } = body || {};

    if (!nome || valor === undefined || valor === null || valor === '') {
        return res.status(400).json({
            erro: "Campos 'nome' e 'valor' são obrigatórios."
        });
    }

    const novoJogo = {
        id: jogos.length > 0
            ? Math.max(...jogos.map(j => j.id)) + 1
            : 1,
        nome,
        valor
    };

    jogos.push(novoJogo);

    res.status(201).json({
        mensagem: "Jogo cadastrado com sucesso!",
        jogo: novoJogo
    });

});

// UPDATE - ATUALIZAR JOGO
app.put('/api/jogos/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const jogo = jogos.find(j => j.id === id);

    if (!jogo) {
        return res.status(404).json({
            erro: "Jogo não encontrado."
        });
    }

    const { nome, valor } = req.body;

    if (!nome || valor === undefined || valor === null) {
        return res.status(400).json({
            erro: "Campos 'nome' e 'valor' são obrigatórios."
        });
    }

    jogo.nome = nome;
    jogo.valor = valor;

    res.status(200).json({
        mensagem: "Jogo atualizado com sucesso!",
        jogo: jogo
    });

});
// DELETE /api/jogos/:id - Excluir jogo
app.delete('/api/jogos/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const indice = jogos.findIndex(j => j.id === id);

    if (indice === -1) {
        return res.status(404).json({
            erro: "Jogo não encontrado."
        });
    }

    const jogoRemovido = jogos.splice(indice, 1);

    res.status(200).json({
        mensagem: "Jogo excluído com sucesso!",
        jogo: jogoRemovido[0]
    });

});
// Inicialização local
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}`);
});

module.exports = app;