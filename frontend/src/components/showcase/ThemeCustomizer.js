import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useTheme } from '../../contexts/ThemeContext';
import { Palette, RotateCcw, Download } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';

const ThemeCustomizer = () => {
  const { currentTheme, predefinedThemes, customColors, updateCustomColor, resetToTheme } = useTheme();
  const { toast } = useToast();
  const [activeColorPicker, setActiveColorPicker] = useState(null);

  const colorProperties = [
    { key: 'primary', label: 'Primary', description: 'Main brand color' },
    { key: 'secondary', label: 'Secondary', description: 'Secondary actions' },
    { key: 'accent', label: 'Accent', description: 'Highlight color' },
    { key: 'background', label: 'Background', description: 'Page background' },
    { key: 'foreground', label: 'Text', description: 'Primary text color' },
    { key: 'muted', label: 'Muted', description: 'Subtle elements' },
    { key: 'border', label: 'Border', description: 'Border color' }
  ];

  const exportTheme = () => {
    const themeConfig = {
      name: `Custom-${Date.now()}`,
      colors: {
        ...predefinedThemes[currentTheme].colors,
        ...customColors
      }
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(themeConfig, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "custom-theme.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();

    toast({
      title: "Theme exported!",
      description: "Your custom theme has been downloaded",
    });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-2 mb-2">
          <Palette className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Theme Customizer</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Customize colors and export your theme
        </p>
      </div>

      <div className="flex-1 overflow-auto">
        <Tabs defaultValue="presets" className="p-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="presets">Presets</TabsTrigger>
            <TabsTrigger value="custom">Custom</TabsTrigger>
          </TabsList>

          <TabsContent value="presets" className="space-y-4 mt-4">
            <div className="space-y-3">
              {Object.entries(predefinedThemes).map(([key, theme]) => (
                <Card 
                  key={key} 
                  className={`p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
                    currentTheme === key ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => resetToTheme(key)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">{theme.name}</h4>
                    {currentTheme === key && (
                      <Badge variant="default" className="text-xs">Active</Badge>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    {['primary', 'secondary', 'accent'].map((colorKey) => (
                      <div
                        key={colorKey}
                        className="w-6 h-6 rounded-full border border-border"
                        style={{ backgroundColor: `hsl(${theme.colors[colorKey]})` }}
                      />
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="custom" className="space-y-4 mt-4">
            <div className="space-y-4">
              {colorProperties.map((prop) => {
                const currentValue = customColors[prop.key] || predefinedThemes[currentTheme].colors[prop.key];
                
                return (
                  <Card key={prop.key} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-sm">{prop.label}</h4>
                        <p className="text-xs text-muted-foreground">{prop.description}</p>
                      </div>
                      <div
                        className="w-8 h-8 rounded-full border border-border cursor-pointer"
                        style={{ backgroundColor: `hsl(${currentValue})` }}
                        onClick={() => setActiveColorPicker(prop.key)}
                      />
                    </div>
                    
                    <input
                      type="text"
                      value={currentValue}
                      onChange={(e) => updateCustomColor(prop.key, e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-background border border-border rounded"
                      placeholder="HSL value (e.g., 160 81% 40%)"
                    />
                  </Card>
                );
              })}
            </div>

            <div className="flex space-x-2 pt-4 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={() => resetToTheme(currentTheme)}
                className="flex-1"
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
              <Button
                size="sm"
                onClick={exportTheme}
                className="flex-1"
              >
                <Download className="w-4 h-4 mr-1" />
                Export
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ThemeCustomizer;