import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import ComponentViewer from '../components/showcase/ComponentViewer';
import ThemeCustomizer from '../components/showcase/ThemeCustomizer';
import { componentCategories } from '../data/mock';
import { Settings, Code, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';

const ComponentShowcase = () => {
  const { categoryName, componentName } = useParams();
  const [viewMode, setViewMode] = useState('preview'); // 'preview' or 'code'
  const [showThemeCustomizer, setShowThemeCustomizer] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar 
        categories={componentCategories}
        activeCategory={categoryName}
        activeComponent={componentName}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Component Library
              </h1>
              <div className="text-sm text-muted-foreground">
                {categoryName ? (
                  componentName ? 
                    `${componentCategories[categoryName]?.name} > ${componentName}` :
                    componentCategories[categoryName]?.name
                ) : 'Welcome to Component Library'}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {/* View Mode Toggle */}
              <div className="flex bg-muted rounded-lg p-1">
                <Button
                  variant={viewMode === 'preview' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('preview')}
                  className="h-8 px-3"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Preview
                </Button>
                <Button
                  variant={viewMode === 'code' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('code')}
                  className="h-8 px-3"
                >
                  <Code className="w-4 h-4 mr-1" />
                  Code
                </Button>
              </div>

              {/* Theme Customizer */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowThemeCustomizer(!showThemeCustomizer)}
                className="h-8 px-3"
              >
                <Settings className="w-4 h-4 mr-1" />
                Customize
              </Button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex">
          <div className="flex-1 overflow-auto">
            <ComponentViewer 
              categoryName={categoryName}
              componentName={componentName}
              viewMode={viewMode}
            />
          </div>

          {/* Theme Customizer Panel */}
          {showThemeCustomizer && (
            <div className="w-80 border-l border-border bg-card/50 backdrop-blur-sm">
              <ThemeCustomizer />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComponentShowcase;