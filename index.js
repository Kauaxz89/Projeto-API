const express = require('express')
const fs = require('fs') //Módulo nativo do node para ler e escrever arquivos

const app = express()

//Middleware essencial: diz ao express para entender quando enviarmos dados em formato Json

app.use(express.json())

// Nossa primeira rota de teste 
app.get('/', (req, res) => {
    res.send('API de Alunos rodando com sucesso!')
})

//Rota para listar todos os alunos
app.get('/alunos', (req, res) => {
    //1. Lemos o arquivo alunos.json do disco rígido como texto puro (utf - 8)

    fs.readFile('alunos.json', 'utf-8', (err, dados) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao ler a base de dados.' })
        }

        //2.Convertemos o texto puro do arquivo em um Array JavaScript real
        const listaAlunos = JSON.parse(dados)

        //3.Devolvemos a lista em formato JSON para o cliente
        res.json(listaAlunos)
    })
})

// Liga o servidor na porta 3000
app.listen(3000, () => {
    console.log(' Servidor rodando em http://localhost:3000')
})

//Rota para buscar um aluno pelo id
app.get('/alunos/:id', (req, res) => {
    const idBuscado = req.params.id //Pega o ID enviado na URL (ex:/alunos/2)

    fs.readFile('alunos.json', 'utf-8', (err, dados) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' })
        const alunos = JSON.parse(dados)
        //Procuramos na lista o aluno que tem o ID igual ao enviado na URL
        const alunoEncontrado = alunos.find(aluno => aluno.id == idBuscado)

        //Se não encontrar o alubo, devolvemos o famoso erro 404 (não encontrado)
        if (!alunoEncontrado) {
            return res.status(404).json({ mensagem: 'Aluno não encontrado.' })
        }

        //Se encontrar, devolve o objeto do aluno
        res.json(alunoEncontrado)
    })
})
