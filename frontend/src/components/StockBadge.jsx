export default function StockBadge({ stock }) {
  const available = stock > 0
  return (
    <span className={available ? 'badge badge-ok' : 'badge badge-out'}>
      {available ? 'Con stock' : 'Agotado'}
    </span>
  )
}