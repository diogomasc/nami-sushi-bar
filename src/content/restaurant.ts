export const restaurant = {
  address: {
    venue: 'Viva Artemia Mall',
    street: 'Av. Artêmia Pires Freitas',
    neighborhood: 'Santo Antônio dos Prazeres',
    city: 'Feira de Santana',
    region: 'BA',
    postalCode: '40301-110',
    mapQuery: 'Viva Artemia Mall, Avenida Artêmia Pires Freitas, Feira de Santana, Bahia',
  },
  hours: { days: 'Terça a domingo', time: 'Das 18h às 23h' },
  rodizioPrice: 119.9,
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim(),
};

export const socialLinks = [
  { id: 'instagram', name: 'Instagram', url: import.meta.env.VITE_INSTAGRAM_URL?.trim() },
  { id: 'whatsapp', name: 'WhatsApp', url: import.meta.env.VITE_WHATSAPP_URL?.trim() },
] as const;

export const deliveryChannels = [
  {
    id: '99food',
    name: '99Food',
    discount: 'R$ 15 de desconto',
    coupon: 'NAMI99',
    alt: 'Entregador de jaqueta amarela ao lado de uma moto, segurando o capacete.',
    url: import.meta.env.VITE_99FOOD_URL?.trim(),
  },
  {
    id: 'ifood',
    name: 'iFood',
    discount: 'R$ 20 de desconto',
    coupon: 'NAMI20',
    alt: 'Entregador de jaqueta vermelha com mochila térmica ao lado de uma moto.',
    url: import.meta.env.VITE_IFOOD_URL?.trim(),
  },
  {
    id: 'online',
    name: 'Cardápio Online',
    discount: 'R$ 10 de desconto',
    coupon: 'NAMI10',
    alt: 'Entregadora junto a uma scooter com caixa térmica verde, segurando o capacete.',
    url: import.meta.env.VITE_CARDAPIO_URL?.trim(),
  },
] as const;
