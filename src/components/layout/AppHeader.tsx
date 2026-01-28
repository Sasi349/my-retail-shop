'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut, Store } from 'lucide-react';
import { User } from '@/data/user';
import { ThemeToggle } from '@/components/ui/theme-toggle';

interface AppHeaderProps {
  user: User;
  onLogout: () => void;
}

export function AppHeader({ user, onLogout }: AppHeaderProps) {
  return (
    <header className="bg-card border-b border-custom px-4 py-3 sticky top-0 z-40 shadow-custom">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded">
            <Store className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-primary">{user.shopName}</h1>
            <p className="text-xs text-secondary">Welcome back, {user.name}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* <ThemeToggle /> */}
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-[#F5F5F5] text-primary-foreground text-sm font-medium">
              {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            className="p-2 h-8 w-8 hover:bg-muted"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
