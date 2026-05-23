export interface TenantConfig {
  slug: string;
  name: string;
  category: string;
  address: string;
  phone: string;
  hours?: string;
  description: string;
  theme: {
    primaryColor: string;
    accentColor: string;
    font: string;
  };
  content: {
    hero: string;
    about: string;
    services: string[];
  };
  domain?: string;
  createdAt: string;
}

export const sampleTenants: Record<string, TenantConfig> = {
  'demo-pizza': {
    slug: 'demo-pizza',
    name: 'Rossville Pizza',
    category: 'Restaurant',
    address: '123 Main St, Hamilton, OH 45011',
    phone: '(513) 555-0123',
    hours: '11am - 10pm',
    description: 'Authentic Italian pizza in the heart of Hamilton\'s historic district, blocks from Spooky Nook.',
    theme: { primaryColor: '#E6392A', accentColor: '#F4A261', font: 'Inter' },
    content: { hero: 'Fresh pizza, local ingredients, unforgettable taste.', about: 'Family-owned since 2018.', services: ['Dine-in', 'Takeout', 'Catering'] },
    createdAt: new Date().toISOString(),
  },
  'demo-boutique': {
    slug: 'demo-boutique',
    name: 'Main Street Boutique',
    category: 'Retail',
    address: '456 High St, Hamilton, OH 45011',
    phone: '(513) 555-0456',
    hours: '10am - 6pm',
    description: 'Curated women\'s fashion in downtown Hamilton\'s DORA district.',
    theme: { primaryColor: '#2A9D8F', accentColor: '#E9C46A', font: 'Playfair Display' },
    content: { hero: 'Timeless style for the modern Hamilton woman.', about: 'Supporting local designers.', services: ['In-store', 'Styling', 'Online orders'] },
    createdAt: new Date().toISOString(),
  },
};