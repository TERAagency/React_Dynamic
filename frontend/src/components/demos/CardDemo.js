import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Heart, Share2, Bookmark, MoreVertical, Star, TrendingUp } from 'lucide-react';

const CardDemo = () => {
  const [interactions, setInteractions] = useState({});

  const handleInteraction = (cardId, action) => {
    setInteractions(prev => ({
      ...prev,
      [cardId]: {
        ...prev[cardId],
        [action]: !prev[cardId]?.[action]
      }
    }));
  };

  return (
    <div className="space-y-8">
      {/* Basic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Default Card */}
        <Card className="hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle>Default Card</CardTitle>
            <CardDescription>
              A simple card with header, content, and footer sections.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This is the content area where you can place any information, 
              text, or other components.
            </p>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" size="sm">Cancel</Button>
            <Button size="sm">Continue</Button>
          </CardFooter>
        </Card>

        {/* Interactive Card */}
        <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <CardHeader className="relative">
            <div className="flex items-center justify-between">
              <CardTitle className="group-hover:text-primary transition-colors">
                Interactive Card
              </CardTitle>
              <Button variant="ghost" size="sm">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
            <CardDescription>
              Hover effects and interactive elements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">John Doe</p>
                <p className="text-sm text-muted-foreground">Product Designer</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between items-center">
            <div className="flex space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleInteraction('card1', 'liked')}
                className={interactions.card1?.liked ? 'text-red-500' : ''}
              >
                <Heart className={`w-4 h-4 ${interactions.card1?.liked ? 'fill-current' : ''}`} />
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleInteraction('card1', 'bookmarked')}
                className={interactions.card1?.bookmarked ? 'text-blue-500' : ''}
              >
                <Bookmark className={`w-4 h-4 ${interactions.card1?.bookmarked ? 'fill-current' : ''}`} />
              </Button>
            </div>
            <Badge variant="secondary">New</Badge>
          </CardFooter>
        </Card>

        {/* Gradient Card */}
        <Card className="bg-gradient-to-br from-card to-card/70 border-border/50 hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span>Premium Card</span>
            </CardTitle>
            <CardDescription>
              Enhanced styling with gradient backgrounds
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm">Revenue</span>
                <span className="font-semibold">$12,450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Growth</span>
                <span className="font-semibold text-green-600 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +12.5%
                </span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
              View Details
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Advanced Card Layouts */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold">Advanced Card Layouts</h3>
        
        {/* Horizontal Card */}
        <Card className="flex hover:shadow-lg transition-all duration-300">
          <div className="w-48 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-l-lg flex items-center justify-center">
            <div className="text-white text-center">
              <Star className="w-8 h-8 mx-auto mb-2" />
              <p className="font-semibold">Featured</p>
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <CardHeader>
              <CardTitle>Horizontal Layout Card</CardTitle>
              <CardDescription>
                Perfect for featured content or media-rich layouts
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground">
                This horizontal card layout is perfect for showcasing featured content, 
                product listings, or any content that benefits from a landscape orientation.
              </p>
            </CardContent>
            <CardFooter>
              <Button>Learn More</Button>
            </CardFooter>
          </div>
        </Card>

        {/* Stats Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Total Users', value: '12,345', change: '+5.4%', color: 'text-blue-600' },
            { label: 'Revenue', value: '$45,678', change: '+12.3%', color: 'text-green-600' },
            { label: 'Growth Rate', value: '23.4%', change: '+2.1%', color: 'text-purple-600' }
          ].map((stat, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <TrendingUp className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold">{stat.value}</p>
                <Badge variant="secondary" className={stat.color}>
                  {stat.change}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Usage Examples */}
      <Card className="p-6 bg-muted/50">
        <h3 className="text-lg font-semibold mb-4">Usage Guidelines</h3>
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-medium mb-2">Card Variants:</h4>
            <ul className="space-y-1 text-muted-foreground ml-4">
              <li>• <strong>Default:</strong> Standard card for general content</li>
              <li>• <strong>Hover Effects:</strong> Cards with lift and shadow animations</li>
              <li>• <strong>Gradient:</strong> Enhanced visual appeal with subtle gradients</li>
              <li>• <strong>Interactive:</strong> Cards with buttons and action states</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-2">Best Practices:</h4>
            <ul className="space-y-1 text-muted-foreground ml-4">
              <li>• Use consistent spacing between card elements</li>
              <li>• Maintain visual hierarchy with proper typography</li>
              <li>• Add hover states for interactive cards</li>
              <li>• Group related cards with consistent layouts</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ButtonDemo;