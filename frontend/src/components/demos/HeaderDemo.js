import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { 
  Search, Menu, Bell, User, Settings, LogOut, 
  Home, FileText, BarChart3, Users, Sun, Moon 
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '../ui/dropdown-menu';

const HeaderDemo = () => {
  const [searchValue, setSearchValue] = useState('');
  const [notifications, setNotifications] = useState(3);
  const [darkMode, setDarkMode] = useState(false);

  const navigationItems = [
    { label: 'Dashboard', icon: Home, active: true },
    { label: 'Projects', icon: FileText, active: false },
    { label: 'Analytics', icon: BarChart3, active: false },
    { label: 'Team', icon: Users, active: false }
  ];

  return (
    <div className="space-y-8">
      {/* Default Header */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Default Header</h3>
        <div className="border border-border rounded-lg overflow-hidden">
          <header className="bg-card border-b border-border px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h1 className="text-xl font-bold text-primary">Brand</h1>
                <nav className="hidden md:flex space-x-6">
                  {navigationItems.map((item) => (
                    <Button
                      key={item.label}
                      variant={item.active ? "default" : "ghost"}
                      size="sm"
                      className="h-8"
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Button>
                  ))}
                </nav>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search..."
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="w-4 h-4" />
                  {notifications > 0 && (
                    <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center">
                      {notifications}
                    </Badge>
                  )}
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem>
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>
        </div>
      </Card>

      {/* Transparent Header */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Transparent Header</h3>
        <div className="border border-border rounded-lg overflow-hidden relative">
          <div className="h-32 bg-gradient-to-r from-emerald-500 to-teal-600"></div>
          <header className="absolute top-0 left-0 right-0 bg-white/10 backdrop-blur-md border-b border-white/20 px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-white">Transparent Brand</h1>
              <div className="flex items-center space-x-4">
                <nav className="hidden md:flex space-x-4">
                  {['Home', 'About', 'Services', 'Contact'].map((item) => (
                    <Button key={item} variant="ghost" size="sm" className="text-white hover:bg-white/20">
                      {item}
                    </Button>
                  ))}
                </nav>
                <Button variant="secondary" size="sm">
                  Get Started
                </Button>
              </div>
            </div>
          </header>
        </div>
      </Card>

      {/* Sticky Header Simulation */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Sticky Header with Scroll Effect</h3>
        <div className="border border-border rounded-lg overflow-hidden">
          <div className="h-64 overflow-y-auto">
            {/* Sticky Header */}
            <header className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border px-6 py-3 transition-all duration-300">
              <div className="flex items-center justify-between">
                <h1 className="text-lg font-bold">Sticky Header</h1>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Search className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Menu className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </header>
            
            {/* Scrollable Content */}
            <div className="p-6 space-y-4">
              {Array.from({ length: 10 }, (_, i) => (
                <Card key={i} className="p-4">
                  <h4 className="font-medium mb-2">Content Block {i + 1}</h4>
                  <p className="text-sm text-muted-foreground">
                    This content demonstrates the sticky header behavior. 
                    As you scroll, the header remains fixed at the top.
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Mobile Responsive Header */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Mobile Responsive Header</h3>
        <div className="space-y-4">
          {/* Desktop View */}
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-muted/50 px-4 py-2 text-xs text-muted-foreground border-b">
              Desktop View (1200px+)
            </div>
            <header className="bg-card px-6 py-4">
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Responsive Brand</h1>
                <nav className="flex space-x-6">
                  {navigationItems.map((item) => (
                    <Button
                      key={item.label}
                      variant={item.active ? "default" : "ghost"}
                      size="sm"
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Button>
                  ))}
                </nav>
                <div className="flex items-center space-x-2">
                  <Input placeholder="Search..." className="w-48" />
                  <Button>Sign In</Button>
                </div>
              </div>
            </header>
          </div>

          {/* Mobile View */}
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-muted/50 px-4 py-2 text-xs text-muted-foreground border-b">
              Mobile View (768px-)
            </div>
            <header className="bg-card px-4 py-3">
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <Menu className="w-5 h-5" />
                </Button>
                <h1 className="text-lg font-bold">Brand</h1>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Search className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="relative">
                    <Bell className="w-4 h-4" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                  </Button>
                </div>
              </div>
            </header>
          </div>
        </div>
      </Card>

      {/* Usage Guidelines */}
      <Card className="p-6 bg-muted/50">
        <h3 className="text-lg font-semibold mb-4">Header Usage Guidelines</h3>
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-medium mb-2">Header Types:</h4>
            <ul className="space-y-1 text-muted-foreground ml-4">
              <li>• <strong>Default:</strong> Standard header for most applications</li>
              <li>• <strong>Transparent:</strong> Overlays content, perfect for hero sections</li>
              <li>• <strong>Sticky:</strong> Remains visible during scroll for better navigation</li>
              <li>• <strong>Animated:</strong> Smooth transitions and scroll-based effects</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-2">Responsive Design:</h4>
            <ul className="space-y-1 text-muted-foreground ml-4">
              <li>• Navigation collapses to hamburger menu on mobile</li>
              <li>• Search functionality adapts to available space</li>
              <li>• User actions remain accessible across all screen sizes</li>
              <li>• Brand logo scales appropriately for different devices</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default HeaderDemo;