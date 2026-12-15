import { useState } from 'react'
import { useProducts } from './hooks/useProducts'
import SearchBar from './components/SearchBar'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import './App.css'

export default function App() {
  const { products, loading, error, createProduct } = useProducts()
  const [search, setSearch] = useState('')

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <main>
      <h1>Productos</h1>
      <ProductForm onSubmit={createProduct} />
      <SearchBar value={search} onChange={setSearch} />
      {loading && <p>Cargando productos...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && <ProductList products={filtered} />}
    </main>
  )
}