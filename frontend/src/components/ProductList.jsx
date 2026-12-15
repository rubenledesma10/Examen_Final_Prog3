import StockBadge from './StockBadge'

export default function ProductList({ products }) {
  if (products.length === 0) {
    return <p>No hay productos para mostrar.</p>
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>${p.price}</td>
            <td>{p.stock}</td>
            <td>
              <StockBadge stock={p.stock} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}