function startingPrice(product) {
  const prices = product.variants?.map((variant) => Number(variant.price)).filter(Number.isFinite)
  return prices?.length ? Math.min(...prices) : Number(product.price) || 0
}

export function sortCatalogProducts(products, sortOrder) {
  if (sortOrder === 'price-asc') {
    return [...products].sort((a, b) => startingPrice(a) - startingPrice(b) || a.name.localeCompare(b.name, 'id'))
  }
  if (sortOrder === 'price-desc') {
    return [...products].sort((a, b) => startingPrice(b) - startingPrice(a) || a.name.localeCompare(b.name, 'id'))
  }
  if (sortOrder === 'name-asc') {
    return [...products].sort((a, b) => a.name.localeCompare(b.name, 'id'))
  }
  return products
}
