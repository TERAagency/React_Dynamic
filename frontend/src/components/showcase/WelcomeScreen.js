import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { featuredComponents, componentCategories } from '../../data/mock';
import { ArrowRight, Star, Zap, Palette, Layout } from 'lucide-react';

const WelcomeScreen = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Zap className="w-4 h-4" />
          <span>100+ Ready-to-Use Components</span>
        </div>
        
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Professional React
          <br />Component Library
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Build stunning applications faster with our comprehensive collection of 
          responsive, customizable, and modern UI components.
        </p>

        <div className="flex justify-center space-x-4">
          <Link to="/category/ui-elements">
            <Button size="lg" className="px-8">
              Explore Components
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link to="/category/layout-structure">
            <Button variant="outline" size="lg" className="px-8">
              <Layout className="w-4 h-4 mr-2" />
              View Layouts
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Components', value: '100+', icon: Palette },
          { label: 'Categories', value: '5', icon: Layout },
          { label: 'Variants', value: '500+', icon: Star },
          { label: 'Themes', value: '4+', icon: Zap }
        ].map((stat, index) => (
          <Card key={index} className="text-center p-6 bg-gradient-to-br from-card to-card/50 border-border/50 hover:shadow-lg transition-all duration-300">
            <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
            <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Featured Components */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-center">Featured Components</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredComponents.map((component, index) => (
            <Card key={index} className="group p-6 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-card to-card/70 border-border/50">
              <div className="mb-4">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {component.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {component.description}
                </p>
                <Badge variant="secondary" className="text-xs">
                  {componentCategories[component.category]?.name}
                </Badge>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium mb-2">Variants:</h4>
                  <div className="flex flex-wrap gap-1">
                    {component.variants.map((variant) => (
                      <Badge key={variant} variant="outline" className="text-xs">
                        {variant}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">Features:</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {component.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <Star className="w-3 h-3 mr-2 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link 
                to={`/component/${component.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="block mt-4"
              >
                <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  View Component
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>

      {/* Categories Overview */}
      <div>
        <h2 className="text-3xl font-bold mb-6 text-center">Component Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(componentCategories).map(([categoryKey, category]) => (
            <Link key={categoryKey} to={`/category/${categoryKey}`}>
              <Card className="group p-6 h-full hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-card to-card/70 border-border/50 cursor-pointer">
                <div className="flex items-center space-x-3 mb-4">
                  {getIcon(category.icon)}
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4">
                  {category.description}
                </p>

                <div className="flex justify-between items-center">
                  <Badge variant="secondary">
                    {category.components.length} components
                  </Badge>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;