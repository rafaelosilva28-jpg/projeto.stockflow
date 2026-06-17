import './TabelaProdutos.css'
import type { Produto } from '../../types/Produto'

type TabelaProdutosProps = {
  produtos: Produto[]
  editarProduto: (produto: Produto) => void
  excluirProduto: (id: number) => void
  venderProduto: (produto: Produto) => void
}

function TabelaProdutos({
  produtos,
  editarProduto,
  excluirProduto,
  venderProduto,
}: TabelaProdutosProps) {
  function definirClasseEstoque(quantidade: number) {
    if (quantidade === 0) {
      return 'sem-estoque'
    }

    if (quantidade <= 5) {
      return 'estoque-baixo'
    }

    return ''
  }

  function definirStatusEstoque(quantidade: number) {
    if (quantidade === 0) {
      return 'Sem estoque'
    }

    if (quantidade <= 5) {
      return 'Estoque baixo'
    }

    return 'Disponível'
  }

  function definirClasseStatus(quantidade: number) {
    if (quantidade === 0) {
      return 'status-zero'
    }

    if (quantidade <= 5) {
      return 'status-baixo'
    }

    return ''
  }

  return (
    <section className="table-card">
      <h2>Lista de produtos</h2>

      <p>Total de produtos: {produtos.length}</p>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Quantidade</th>
            <th>Categoria</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {produtos.map((produto) => (
            <tr
              key={produto.id}
              className={definirClasseEstoque(produto.quantidade)}
            >
              <td>{produto.nome}</td>
              <td>R$ {produto.preco}</td>
              <td>{produto.quantidade}</td>
              <td>{produto.categoria}</td>
              <td className={definirClasseStatus(produto.quantidade)}>
                {definirStatusEstoque(produto.quantidade)}
              </td>

              <td className="actions">
                <button
                  className="btn-edit"
                  onClick={() => editarProduto(produto)}
                >
                  Editar
                </button>

                <button
                  className="btn-edit"
                  onClick={() => venderProduto(produto)}
                  disabled={produto.quantidade === 0}
                >
                  Vender 1
                </button>

                <button
                  className="btn-delete"
                  onClick={() => excluirProduto(produto.id)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default TabelaProdutos