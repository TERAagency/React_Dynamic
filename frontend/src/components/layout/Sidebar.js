import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, ChevronDown } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';

const Sidebar = ({ categories, activeCategory, activeComponent }) => {
  const [expandedCategories, setExpandedCategories] = useState({
    'layout-structure': true,
    'ui-elements': true
  });
  const location = useLocation();

  const toggleCategory = (categoryKey) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryKey]: !prev[categoryKey]
    }));
  };

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon className="w-4 h-4" /> : <LucideIcons.Circle className="w-4 h-4" />;
  };

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <Link to="/" className="block">
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            React Components
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Professional UI Library
          </p>
        </Link>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {Object.entries(categories).map(([categoryKey, category]) => {
            const isExpanded = expandedCategories[categoryKey];
            const isActive = activeCategory === categoryKey;

            return (
              <div key={categoryKey} className="space-y-1">
                {/* Category Header */}
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className="w-full justify-start px-3 py-2 h-auto"
                  onClick={() => toggleCategory(categoryKey)}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      {getIcon(category.icon)}
                      <div className="text-left">
                        <div className="font-medium text-sm">{category.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {category.components.length} components
                        </div>
                      </div>
                    </div>
                    {isExpanded ? 
                      <ChevronDown className="w-4 h-4" /> : 
                      <ChevronRight className="w-4 h-4" />
                    }
                  </div>
                </Button>

                {/* Component List */}
                {isExpanded && (
                  <div className="ml-6 space-y-1">
                    {category.components.map((component) => {
                      const componentKey = component.toLowerCase().replace(/\s+/g, '-');
                      const isComponentActive = activeComponent === componentKey;

                      return (
                        <Link
                          key={component}
                          to={`/component/${componentKey}`}
                          className="block"
                        >
                          <Button
                            variant={isComponentActive ? "default" : "ghost"}
                            size="sm"
                            className="w-full justify-start px-3 py-1.5 h-auto font-normal"
                          >
                            <span className="text-sm">{component}</span>
                            {component === 'Button' || component === 'Card' || component === 'Header' ? (
                              <Badge variant="secondary" className="ml-auto text-xs">
                                Ready
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="ml-auto text-xs">
                                Soon
                              </Badge>
                            )}
                          </Button>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Built with React & Tailwind CSS
          </p>
          <div className="flex justify-center space-x-1 mt-2">
            <Badge variant="outline" className="text-xs">
              100+ Components
            </Badge>
            <Badge variant="outline" className="text-xs">
              Fully Responsive
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;