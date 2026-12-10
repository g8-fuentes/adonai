const img = (name) => `${import.meta.env.BASE_URL}img/${name}.webp`

// Número de WhatsApp que recebe os pedidos (somente dígitos, com DDI 55 + DDD).
export const WHATSAPP_NUMBER = '5514997303879'
export const WHATSAPP_CONTACT_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Oi, vim pelo site e queria saber mais.')}`

export const categories = [
  { id: 'tortinhas', name: 'Tortinhas', emoji: '🥧' },
  { id: 'surpresas', name: 'Surpresas de uva', emoji: '🍇' },
  { id: 'brownietone', name: 'Brownietone', emoji: '🍫' },
  { id: 'docinhos', name: 'Docinhos', emoji: '🤍' },
]

export const products = [
  {
    id: 'tortinha-morango',
    category: 'tortinhas',
    name: 'Tortinha de geleia de morango',
    description: 'Geleia de morango com creme de leite Ninho.',
    price: 15,
    imagePosition: '50% 58%',
    images: [img('tortinha-morango')],
  },
  {
    id: 'tortinha-amora',
    category: 'tortinhas',
    name: 'Tortinha de amora',
    description: 'Camada de amora com creme de leite Ninho.',
    price: 15,
    imagePosition: '50% 62%',
    images: [img('tortinha-amora')],
  },
  {
    id: 'tortinha-maracuja',
    category: 'tortinhas',
    name: 'Tortinha de maracujá',
    description: 'Maracujá com chocolate meio amargo.',
    price: 15,
    imagePosition: '50% 72%',
    images: [img('tortinha-maracuja')],
  },
  {
    id: 'surpresa-uva',
    category: 'surpresas',
    name: 'Surpresa de uva',
    description: 'Uva com creme de leite Ninho e chocolate.',
    price: 15,
    imagePosition: '50% 75%',
    images: [img('surpresa-uva')],
  },
  {
    id: 'travessa-uva',
    category: 'surpresas',
    name: 'Travessa de surpresa de uva 1,5 L',
    description: 'Travessa de 1,5 litro de surpresa de uva com creme de leite Ninho. Ideal para compartilhar.',
    price: 84.9,
    badge: 'Para compartilhar',
    imagePosition: '50% 78%',
    images: [img('travessa-uva')],
  },
  {
    id: 'brownietone',
    category: 'brownietone',
    name: 'Brownietone',
    description: 'O queridinho da casa, coberto de chocolate.',
    price: 25,
    // Acima de 5 unidades, cada uma sai por R$ 20
    bulk: { minQty: 6, price: 20, label: 'Acima de 5 unidades: R$ 20 cada' },
    badge: 'Favorito',
    imagePosition: '50% 78%',
    images: [img('brownietone-natal'), img('brownietone-recheio'), img('brownietone-2'), img('brownietone')],
  },
  {
    id: 'brigadeiro-ninho-uva',
    category: 'docinhos',
    name: 'Brigadeiro de Ninho com uva verde',
    description: 'Caixinha com 4 brigadeiros de leite Ninho recheados com uva verde.',
    unit: 'caixinha',
    price: 13,
    imagePosition: '50% 72%',
    images: [img('brigadeiro-ninho-uva')],
  },
]

export const unitPrice = (product, qty) =>
  product.bulk && qty >= product.bulk.minQty ? product.bulk.price : product.price

export const formatBRL = (value) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
