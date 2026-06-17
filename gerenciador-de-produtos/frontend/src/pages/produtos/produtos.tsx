import { api } from '../../services/api'
import TabelaProdutos from '../../components/TabelaProdutos/TabelaProdutos'
import FormularioProduto from '../../components/FormularioProduto/FormularioProduto'
import { useEffect, useState } from 'react'
import type { Produto } from '../../types/Produto'

function Produtos() {
  const [produtos, setProdutos] = useState<Produto[]>([])

  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [categoria, setCategoria] = useState('')
  const [produtoEditandoId, setProdutoEditandoId] = useState<number | null>(null)
  const [busca, setBusca] = useState('')

  const produtosFiltrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(busca.toLowerCase())
  )

  async function buscarProdutos() {
    const resposta = await api.get('/produtos')
    setProdutos(resposta.data)
  }

  useEffect(() => {
    buscarProdutos()
  }, [])

  async function cadastrarProduto(event: React.FormEvent) {
    event.preventDefault()

    if (produtoEditandoId !== null) {
      const resposta = await api.put(`/produtos/${produtoEditandoId}`, {
        nome,
        preco: Number(preco),
        quantidade: Number(quantidade),
        categoria,
      })

      const produtosAtualizados = produtos.map((produto) =>
        produto.id === produtoEditandoId ? resposta.data : produto
      )

      setProdutos(produtosAtualizados)
      setProdutoEditandoId(null)
    } else {
      const resposta = await api.post('/produtos', {
        nome,
        preco: Number(preco),
        quantidade: Number(quantidade),
        categoria,
      })

      setProdutos([...produtos, resposta.data])
    }

    setNome('')
    setPreco('')
    setQuantidade('')
    setCategoria('')
  }

  async function excluirProduto(id: number) {
    const confirmar = confirm('Tem certeza que deseja excluir este produto?')

    if (!confirmar) {
      return
    }

    await api.delete(`/produtos/${id}`)

    const produtosAtualizados = produtos.filter((produto) => produto.id !== id)
    setProdutos(produtosAtualizados)
  }

  function editarProduto(produto: Produto) {
    setProdutoEditandoId(produto.id)
    setNome(produto.nome)
    setPreco(String(produto.preco))
    setQuantidade(String(produto.quantidade))
    setCategoria(produto.categoria)
  }

  async function venderProduto(produto: Produto) {
    if (produto.quantidade <= 0) {
      alert('Produto sem estoque.')
      return
    }

    const resposta = await api.put(`/produtos/${produto.id}`, {
      nome: produto.nome,
      preco: produto.preco,
      quantidade: produto.quantidade - 1,
      categoria: produto.categoria,
    })

    const produtosAtualizados = produtos.map((item) =>
      item.id === produto.id ? resposta.data : item
    )

    setProdutos(produtosAtualizados)
  }

  return (
    <main>
      <h1>Produtos</h1>
      <p>Gerencie os produtos cadastrados no sistema.</p>

      <FormularioProduto
        nome={nome}
        preco={preco}
        quantidade={quantidade}
        categoria={categoria}
        produtoEditandoId={produtoEditandoId}
        setNome={setNome}
        setPreco={setPreco}
        setQuantidade={setQuantidade}
        setCategoria={setCategoria}
        cadastrarProduto={cadastrarProduto}
      />

      <section className="search-card">
        <h2>Pesquisar produtos</h2>

        <input
          className="search-input"
          type="text"
          placeholder="Digite o nome do produto..."
          value={busca}
          onChange={(event) => setBusca(event.target.value)}
        />
      </section>

      <TabelaProdutos
        produtos={produtosFiltrados}
        editarProduto={editarProduto}
        excluirProduto={excluirProduto}
        venderProduto={venderProduto}
      />
    </main>
  )
}

export default Produtos