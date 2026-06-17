import './FormularioProduto.css'

type FormularioProdutoProps = {
  nome: string
  preco: string
  quantidade: string
  categoria: string
  produtoEditandoId: number | null
  setNome: (valor: string) => void
  setPreco: (valor: string) => void
  setQuantidade: (valor: string) => void
  setCategoria: (valor: string) => void
  cadastrarProduto: (event: React.FormEvent) => void
}

function FormularioProduto({
  nome,
  preco,
  quantidade,
  categoria,
  produtoEditandoId,
  setNome,
  setPreco,
  setQuantidade,
  setCategoria,
  cadastrarProduto,
}: FormularioProdutoProps) {
  return (
    <section className="form-card">
      <h2>
        {produtoEditandoId === null ? 'Cadastrar produto' : 'Editar produto'}
      </h2>

      <form className="form-grid" onSubmit={cadastrarProduto}>
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
        />

        <input
          type="number"
          placeholder="Preço"
          value={preco}
          onChange={(event) => setPreco(event.target.value)}
        />

        <input
          type="number"
          placeholder="Quantidade"
          value={quantidade}
          onChange={(event) => setQuantidade(event.target.value)}
        />

        <input
          type="text"
          placeholder="Categoria"
          value={categoria}
          onChange={(event) => setCategoria(event.target.value)}
        />

        <button type="submit">
          {produtoEditandoId === null ? 'Salvar produto' : 'Atualizar produto'}
        </button>
      </form>
    </section>
  )
}

export default FormularioProduto