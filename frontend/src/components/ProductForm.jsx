import { useState } from 'react'

export default function ProductForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!name.trim()) return setError('El nombre es obligatorio')
    if (Number(price) < 0) return setError('El precio no puede ser negativo')
    if (Number(stock) < 0) return setError('El stock no puede ser menor que cero')

    setSaving(true)
    try {
      await onSubmit({
        name: name.trim(),
        price: Number(price),
        stock: parseInt(stock, 10),
      })
      setName('')
      setPrice('')
      setStock('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registrar producto</h2>
      <input
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        step="0.01"
        placeholder="Precio"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />
      <button type="submit" disabled={saving}>
        {saving ? 'Guardando...' : 'Guardar'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}