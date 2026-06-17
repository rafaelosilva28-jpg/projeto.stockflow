const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')

const app = express()

app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'stockflow'
})

db.connect((erro) => {
  if (erro) {
    console.log('Erro ao conectar no MySQL:', erro)
    return
  }

  console.log('Conectado ao MySQL!')
})

app.get('/', (req, res) => {
  res.send('API StockFlow funcionando!')
})

app.get('/produtos', (req, res) => {
  const sql = 'SELECT * FROM produtos'

  db.query(sql, (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro)
    }

    res.json(resultado)
  })
})

app.post('/produtos', (req, res) => {
  const { nome, preco, quantidade, categoria } = req.body

  const sql = 'INSERT INTO produtos (nome, preco, quantidade, categoria) VALUES (?, ?, ?, ?)'

  db.query(sql, [nome, preco, quantidade, categoria], (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro)
    }

    res.status(201).json({
      id: resultado.insertId,
      nome,
      preco,
      quantidade,
      categoria
    })
  })
})

app.delete('/produtos/:id', (req, res) => {
  const { id } = req.params

  const sql = 'DELETE FROM produtos WHERE id = ?'

  db.query(sql, [id], (erro) => {
    if (erro) {
      return res.status(500).json(erro)
    }

    res.status(200).json({
      mensagem: 'Produto excluído com sucesso'
    })
  })
})

app.put('/produtos/:id', (req, res) => {
  const { id } = req.params
  const { nome, preco, quantidade, categoria } = req.body

  const sql = `
    UPDATE produtos 
    SET nome = ?, preco = ?, quantidade = ?, categoria = ?
    WHERE id = ?
  `

  db.query(sql, [nome, preco, quantidade, categoria, id], (erro) => {
    if (erro) {
      return res.status(500).json(erro)
    }

    res.status(200).json({
      id: Number(id),
      nome,
      preco,
      quantidade,
      categoria
    })
  })
})

app.listen(3001, () => {
  console.log('Servidor rodando na porta 3001')
})