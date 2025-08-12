export const componentCategories = {
  'layout-structure': {
    name: 'Layout & Structure',
    icon: 'Layout',
    description: 'Essential building blocks for page structure',
    components: [
      'Header', 'Sidebar', 'Footer', 'Grid', 'Hero Section', 'Card', 
      'Modal', 'Accordion', 'Tabs', 'Breadcrumbs', 'Sticky Header'
    ]
  },
  'ui-elements': {
    name: 'UI Elements & Controls',
    icon: 'Palette',
    description: 'Interactive elements and form controls',
    components: [
      'Button', 'IconButton', 'Toggle', 'Checkbox', 'Radio Button',
      'Dropdown', 'Input Field', 'TextArea', 'Search Bar', 'Slider',
      'Progress Bar', 'Tooltip', 'Badge', 'Avatar', 'Notification'
    ]
  },
  'functional': {
    name: 'Functional Components',
    icon: 'Cog',
    description: 'Advanced functionality and integrations',
    components: [
      'Form', 'Authentication', 'Protected Route', 'Theme Switcher',
      'File Uploader', 'Date Picker', 'Calendar', 'Payment Gateway',
      'Chat Widget', 'Video Player', 'Map Viewer'
    ]
  },
  'data-visualization': {
    name: 'Data Visualization',
    icon: 'BarChart3',
    description: 'Charts, graphs and data display',
    components: [
      'Chart', 'Graph', 'Table', 'Tree View', 'Timeline', 'Heatmap',
      'Gauge', 'KPI Card', 'Stats Widget', 'Dashboard Panel'
    ]
  },
  'creative': {
    name: 'Creative & Innovative',
    icon: 'Sparkles',
    description: 'Modern effects and animations',
    components: [
      'Parallax Section', 'Animated Background', 'Particle Effects',
      'Typing Animation', 'Scroll Animation', '3D Model Viewer',
      'Carousel', 'Image Gallery', 'Flip Card', 'Confetti Animation'
    ]
  }
};

export const featuredComponents = [
  {
    name: 'Advanced Button',
    category: 'ui-elements',
    description: 'Highly customizable button with multiple variants and animations',
    variants: ['default', 'outline', 'ghost', 'gradient', 'neon'],
    features: ['Hover animations', 'Loading states', 'Icon support', 'Size variants']
  },
  {
    name: 'Dynamic Header',
    category: 'layout-structure',
    description: 'Responsive header with smooth scroll effects and theme integration',
    variants: ['default', 'transparent', 'sticky', 'animated'],
    features: ['Auto-hide on scroll', 'Theme switching', 'Mobile responsive', 'Search integration']
  },
  {
    name: 'Smart Card',
    category: 'layout-structure',
    description: 'Versatile card component with multiple layouts and interactions',
    variants: ['default', 'hover-lift', 'glass', 'gradient', 'minimal'],
    features: ['Hover effects', 'Loading states', 'Image support', 'Action buttons']
  }
];

export const sampleCodeSnippets = {
  'Button': `import { Button } from './components/ui/button';

// Basic usage
<Button variant="default" size="md">
  Click me
</Button>

// With icon and loading
<Button 
  variant="gradient" 
  size="lg" 
  loading={isLoading}
  icon={<Star className="w-4 h-4" />}
>
  Save to favorites
</Button>`,

  'Header': `import { Header } from './components/layout/Header';

// Basic usage
<Header 
  title="My App"
  navigation={[
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' }
  ]}
  showSearch={true}
  variant="sticky"
/>`,

  'Card': `import { Card } from './components/ui/card';

// Basic card
<Card variant="hover-lift" className="p-6">
  <Card.Header>
    <Card.Title>Amazing Feature</Card.Title>
  </Card.Header>
  <Card.Content>
    Your content here
  </Card.Content>
  <Card.Footer>
    <Button>Learn More</Button>
  </Card.Footer>
</Card>`
};

export const themeExamples = {
  emerald: {
    preview: 'Professional emerald green theme perfect for business applications',
    useCases: ['Corporate websites', 'Admin dashboards', 'SaaS platforms']
  },
  ocean: {
    preview: 'Deep ocean blue theme ideal for tech and innovation',
    useCases: ['Tech startups', 'Developer tools', 'AI platforms']
  },
  sunset: {
    preview: 'Warm sunset orange theme for creative and energetic brands',
    useCases: ['Creative agencies', 'Entertainment', 'Social platforms']
  },
  midnight: {
    preview: 'Dark midnight theme for modern, sleek applications',
    useCases: ['Gaming platforms', 'Developer tools', 'Dark mode apps']
  }
};