import { findProduct } from './data/products'

const pages: Record<string, [title: string, description: string]> = {
  '/': ['Jorr | Gym equipment for small rooms', 'A concept store for home gym equipment in Bangladesh. Filter by muscle, plan your room to scale and see what your bag weighs.'],
  '/shop': ['All equipment | Jorr', 'Weights, ropes, mats and boxing gear. Filter by the muscles you want to train.'],
  '/build': ['Plan your room | Jorr', 'Set your room size, choose equipment and see if it fits, with a running total.'],
  '/about': ['About the names | Jorr', 'Every product is named after an everyday Bangla word. Here is what they mean.'],
  '/contact': ['Delivery and contact | Jorr', 'How delivery by weight works, and a message form for the Jorr demo store.'],
  '/wishlist': ['Saved | Jorr', 'The equipment you saved.'],
  '/bag': ['Your bag | Jorr', 'What is in your bag, what it costs and what it weighs.'],
  '/checkout': ['Checkout | Jorr', 'A demo checkout. Nothing is sent or stored.'],
}

export function pageMeta(path: string) {
  const image = '/look/share.jpg'
  const product = findProduct(path.match(/^\/products\/([^/]+)$/)?.[1])
  if (product) return { title: `${product.name}: ${product.what} | Jorr`, description: product.summary, image }
  const [title, description] = pages[path] ?? ['Page not found | Jorr', 'This page does not exist.']
  return { title, description, image }
}
