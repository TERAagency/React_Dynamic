import React from 'react';
import { useParams } from 'react-router-dom';
import WelcomeScreen from './WelcomeScreen';
import ComponentDemo from './ComponentDemo';
import { componentCategories, featuredComponents, sampleCodeSnippets } from '../../data/mock';

const ComponentViewer = ({ categoryName, componentName, viewMode }) => {
  // If no component or category selected, show welcome screen
  if (!categoryName && !componentName) {
    return <WelcomeScreen />;
  }

  // If category selected but no component, show category overview
  if (categoryName && !componentName) {
    const category = componentCategories[categoryName];
    if (!category) return <div className="p-8">Category not found</div>;

    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
            <p className="text-lg text-muted-foreground">{category.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.components.map((component) => {
              const componentKey = component.toLowerCase().replace(/\s+/g, '-');
              const isReady = ['Button', 'Card', 'Header'].includes(component);

              return (
                <div
                  key={component}
                  className="group border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300 cursor-pointer bg-card/50 backdrop-blur-sm"
                  onClick={() => window.location.href = `/component/${componentKey}`}
                >
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                    {component}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {isReady ? 'Ready to use component with multiple variants' : 'Coming soon with advanced features'}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className={`text-xs px-2 py-1 rounded ${
                      isReady ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {isReady ? 'Ready' : 'In Progress'}
                    </span>
                    <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">
                      View →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // If specific component selected, show component demo
  return (
    <ComponentDemo 
      componentName={componentName}
      viewMode={viewMode}
    />
  );
};

export default ComponentViewer;