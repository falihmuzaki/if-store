import assert from 'node:assert/strict'
import test from 'node:test'
import { sortCatalogProducts } from './catalog-sort.js'

const products = [
  { id: 1, name: 'Zeta', price: 200 },
  { id: 2, name: 'Beta', variants: [{ price: 150 }, { price: 50 }] },
  { id: 3, name: 'Alpha', price: 50 },
]

test('recommended order is preserved without mutating products', () => {
  const sorted = sortCatalogProducts(products, 'recommended')

  assert.deepEqual(sorted, products)
  assert.equal(sorted, products)
})

test('price sorting uses the lowest variant price and breaks ties by name', () => {
  assert.deepEqual(sortCatalogProducts(products, 'price-asc').map(({ id }) => id), [3, 2, 1])
  assert.deepEqual(sortCatalogProducts(products, 'price-desc').map(({ id }) => id), [1, 3, 2])
  assert.deepEqual(products.map(({ id }) => id), [1, 2, 3])
})

test('name sorting uses Indonesian collation', () => {
  assert.deepEqual(sortCatalogProducts(products, 'name-asc').map(({ name }) => name), ['Alpha', 'Beta', 'Zeta'])
})
