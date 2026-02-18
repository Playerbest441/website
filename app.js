import React from 'https://esm.sh/react@18.3.1';
import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client';

const products = [
  {
    id: 1,
    name: 'CyberPulse Headphones',
    price: '$149',
    tag: 'Best Seller',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 2,
    name: 'Nova Smart Watch',
    price: '$199',
    tag: 'New Drop',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 3,
    name: 'Glow Mechanical Keyboard',
    price: '$129',
    tag: 'Hot Deal',
    image:
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 4,
    name: 'AeroStreet Sneakers',
    price: '$179',
    tag: 'Limited',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 5,
    name: 'Orbit Smart Lamp',
    price: '$89',
    tag: 'Trending',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 6,
    name: 'Titan Fitness Bottle',
    price: '$39',
    tag: 'Eco Pick',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80'
  }
];

const e = React.createElement;

function ProductCard({ product }) {
  return e(
    'article',
    { className: 'card' },
    e('span', { className: 'tag' }, product.tag),
    e('img', { src: product.image, alt: product.name, loading: 'lazy' }),
    e(
      'div',
      { className: 'card-content' },
      e('h4', null, product.name),
      e(
        'div',
        { className: 'card-row' },
        e('strong', null, product.price),
        e('button', null, 'Add to cart')
      )
    )
  );
}

function App() {
  return e(
    'div',
    { className: 'page' },
    e(
      'header',
      { className: 'hero' },
      e(
        'nav',
        { className: 'nav' },
        e('h1', null, 'NeonCart'),
        e('button', { className: 'ghost' }, 'Sign In')
      ),
      e(
        'div',
        { className: 'hero-content' },
        e('p', { className: 'badge' }, '⚡ 24hr Flash Sale Live'),
        e('h2', null, 'Shop Cool Products that Feel from the Future'),
        e(
          'p',
          null,
          'Discover tech, fashion, and lifestyle drops curated for creators and trendsetters.'
        ),
        e(
          'div',
          { className: 'cta-row' },
          e('button', { className: 'primary' }, 'Shop Collection'),
          e('button', { className: 'secondary' }, 'View Lookbook')
        )
      )
    ),
    e(
      'main',
      null,
      e(
        'section',
        { className: 'section-head' },
        e('h3', null, 'Trending Products'),
        e('a', { href: '#' }, 'See all')
      ),
      e(
        'section',
        { className: 'grid' },
        ...products.map((product) => e(ProductCard, { key: product.id, product }))
      )
    )
  );
}

createRoot(document.getElementById('root')).render(e(App));
