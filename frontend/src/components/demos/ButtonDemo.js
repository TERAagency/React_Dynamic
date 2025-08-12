import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Heart, Star, Download, Send, Settings, ArrowRight, Loader2 } from 'lucide-react';

const ButtonDemo = () => {
  const [loadingStates, setLoadingStates] = useState({});

  const simulateLoading = (buttonId) => {
    setLoadingStates(prev => ({ ...prev, [buttonId]: true }));
    setTimeout(() => {
      setLoadingStates(prev => ({ ...prev, [buttonId]: false }));
    }, 2000);
  };

  const variants = [
    { name: 'Default', variant: 'default' },
    { name: 'Secondary', variant: 'secondary' },
    { name: 'Outline', variant: 'outline' },
    { name: 'Ghost', variant: 'ghost' },
    { name: 'Destructive', variant: 'destructive' }
  ];

  const sizes = [
    { name: 'Small', size: 'sm' },
    { name: 'Medium', size: 'default' },
    { name: 'Large', size: 'lg' }
  ];

  return (
    <div className="space-y-8">
      {/* Basic Variants */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Button Variants</h3>
        <div className="flex flex-wrap gap-4">
          {variants.map((variant) => (
            <Button 
              key={variant.name}
              variant={variant.variant}
              onClick={() => simulateLoading(variant.name)}
              disabled={loadingStates[variant.name]}
            >
              {loadingStates[variant.name] ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              {variant.name}
            </Button>
          ))}
        </div>
      </Card>

      {/* Sizes */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Button Sizes</h3>
        <div className="flex items-center gap-4">
          {sizes.map((size) => (
            <Button key={size.name} size={size.size}>
              {size.name}
            </Button>
          ))}
        </div>
      </Card>

      {/* With Icons */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Buttons with Icons</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <Button onClick={() => simulateLoading('heart')}>
            <Heart className="w-4 h-4 mr-2" />
            Like
          </Button>
          <Button variant="outline" onClick={() => simulateLoading('star')}>
            <Star className="w-4 h-4 mr-2" />
            Favorite
          </Button>
          <Button variant="secondary" onClick={() => simulateLoading('download')}>
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          <Button variant="ghost" onClick={() => simulateLoading('send')}>
            <Send className="w-4 h-4 mr-2" />
            Send
          </Button>
          <Button variant="outline" onClick={() => simulateLoading('settings')}>
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button onClick={() => simulateLoading('arrow')}>
            Get Started
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </Card>

      {/* Custom Gradient Buttons */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Custom Gradient Buttons</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Button 
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white"
            onClick={() => simulateLoading('gradient1')}
          >
            {loadingStates['gradient1'] ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Emerald Gradient
          </Button>
          
          <Button 
            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
            onClick={() => simulateLoading('gradient2')}
          >
            {loadingStates['gradient2'] ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Ocean Gradient
          </Button>
          
          <Button 
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
            onClick={() => simulateLoading('gradient3')}
          >
            {loadingStates['gradient3'] ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Sunset Gradient
          </Button>
        </div>
      </Card>

      {/* Interactive States */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Interactive States</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <Button disabled>Disabled Button</Button>
            <Badge variant="secondary">disabled={true}</Badge>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button onClick={() => simulateLoading('loading-demo')}>
              {loadingStates['loading-demo'] ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Loading...
                </>
              ) : (
                'Click for Loading State'
              )}
            </Button>
            <Badge variant="secondary">loading state</Badge>
          </div>
        </div>
      </Card>

      {/* Usage Guidelines */}
      <Card className="p-6 bg-muted/50">
        <h3 className="text-lg font-semibold mb-4">Usage Guidelines</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <div>
              <strong>Primary buttons</strong> should be used for main actions like "Submit", "Save", or "Continue"
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
            <div>
              <strong>Secondary buttons</strong> are perfect for alternative actions like "Cancel" or "Go Back"
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
            <div>
              <strong>Outline buttons</strong> work well for less prominent actions while maintaining visibility
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-muted-foreground rounded-full mt-2"></div>
            <div>
              <strong>Ghost buttons</strong> are ideal for navigation or subtle interactions
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ThemeCustomizer;