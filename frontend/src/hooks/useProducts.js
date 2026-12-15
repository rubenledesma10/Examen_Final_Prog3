import { useEffect, useState } from 'react'
import { client } from '../graphql/client'
import { CREATE_PRODUCT, GET_PRODUCTS } from '../graphql/queries'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true

    client
      .query({ query: GET_PRODUCTS, fetchPolicy: 'no-cache' })
      .then(({ data }) => {
        if (!active) return
        setProducts(data.products)
        setError(null)
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  const createProduct = async (input) => {
    await client.mutate({ mutation: CREATE_PRODUCT, variables: { input } })
    setLoading(true)
    setReloadKey((key) => key + 1)
  }

  return { products, loading, error, createProduct }
}
