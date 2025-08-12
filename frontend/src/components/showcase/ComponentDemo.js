import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { sampleCodeSnippets } from '../../data/mock';
import { Copy, Check, Play, Settings } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';

// Import demo components
import ButtonDemo from '../demos/ButtonDemo';
import CardDemo from '../demos/CardDemo';
import HeaderDemo from '../demos/HeaderDemo';

const ComponentDemo = ({ componentName, viewMode }) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const { toast } = useToast();

  const componentMap = {
    'button': ButtonDemo,
    'advanced-button': ButtonDemo,
    'card': CardDemo,
    'smart-card': CardDemo,
    'header': HeaderDemo,
    'dynamic-header': HeaderDemo
  };

  const DemoComponent = componentMap[componentName] || (() => (
    <div className="text-center py-12">
      <div className="text-4xl mb-4">🚧</div>
      <h3 className="text-xl font-semibold mb-2">Component In Development</h3>
      <p className="text-muted-foreground">
        This component is being built and will be available soon!
      </p>
    </div>
  ));

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      toast({
        title: "Code copied!",
        description: "Component code has been copied to clipboard",
      });
      setTimeout(() => setCopiedCode(false), 2000);
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Could not copy code to clipboard",
        variant: "destructive"
      });
    }
  };

  const componentTitle = componentName?.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ') || 'Component';

  const codeSnippet = sampleCodeSnippets[componentTitle] || sampleCodeSnippets['Button'];

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{componentTitle}</h1>
              <p className="text-muted-foreground">
                Professional, customizable, and fully responsive component
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">
                <Play className="w-3 h-3 mr-1" />
                Interactive
              </Badge>
              <Badge variant="outline">
                <Settings className="w-3 h-3 mr-1" />
                Customizable
              </Badge>
            </div>
          </div>
        </div>

        {/* Component Demo */}
        {viewMode === 'preview' ? (
          <div className="space-y-8">
            {/* Live Demo */}
            <Card className="p-8 bg-gradient-to-br from-card to-card/70">
              <h2 className="text-xl font-semibold mb-6">Live Demo</h2>
              <DemoComponent />
            </Card>

            {/* Code Example */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Code Example</h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyCode(codeSnippet)}
                  className="h-8"
                >
                  {copiedCode ? (
                    <Check className="w-4 h-4 mr-1" />
                  ) : (
                    <Copy className="w-4 h-4 mr-1" />
                  )}
                  {copiedCode ? 'Copied!' : 'Copy'}
                </Button>
              </div>
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                <code>{codeSnippet}</code>
              </pre>
            </Card>
          </div>
        ) : (
          /* Code View */
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Component Code</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyCode(codeSnippet)}
              >
                {copiedCode ? (
                  <Check className="w-4 h-4 mr-1" />
                ) : (
                  <Copy className="w-4 h-4 mr-1" />
                )}
                {copiedCode ? 'Copied!' : 'Copy Code'}
              </Button>
            </div>
            
            <Tabs defaultValue="usage" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="usage">Usage</TabsTrigger>
                <TabsTrigger value="props">Props</TabsTrigger>
                <TabsTrigger value="examples">Examples</TabsTrigger>
              </TabsList>
              
              <TabsContent value="usage" className="mt-4">
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{codeSnippet}</code>
                </pre>
              </TabsContent>
              
              <TabsContent value="props" className="mt-4">
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{`// Props for ${componentTitle}
interface ${componentTitle}Props {
  variant?: 'default' | 'outline' | 'ghost' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}`}</code>
                </pre>
              </TabsContent>
              
              <TabsContent value="examples" className="mt-4">
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{`// Multiple usage examples
<${componentTitle} variant="default">Default</${componentTitle}>
<${componentTitle} variant="outline">Outline</${componentTitle}>
<${componentTitle} variant="ghost">Ghost</${componentTitle}>
<${componentTitle} variant="gradient">Gradient</${componentTitle}>

// With different sizes
<${componentTitle} size="sm">Small</${componentTitle}>
<${componentTitle} size="md">Medium</${componentTitle}>
<${componentTitle} size="lg">Large</${componentTitle}>`}</code>
                </pre>
              </TabsContent>
            </Tabs>
          </Card>
        )}
      </div>
    </div>
  );
};

export default WelcomeScreen;