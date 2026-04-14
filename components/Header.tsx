'use client';

import React from 'react';
import { Building2, Search, Bell, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Buy', href: '#', active: true },
  { label: 'Rent', href: '#', active: false },
  { label: 'Sell', href: '#', active: false },
  { label: 'Saved Homes', href: '#', active: false },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "sticky top-0 z-50 transition-all duration-300",
      "border-b border-border/50",
      isScrolled 
        ? "bg-background/40 backdrop-blur-md shadow-md py-2" 
        : "bg-background/70 backdrop-blur-md py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger className="md:hidden rounded-full transition-all duration-300 active:scale-95 p-2 hover:bg-muted inline-flex items-center justify-center">
                <Menu className="w-5 h-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <Building2 className="text-primary w-5 h-5" /> LuxeEstate
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={cn(
                        'text-lg font-medium px-4 py-2 rounded-lg transition-colors',
                        link.active
                          ? 'bg-primary/10 text-primary'
                          : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-nordic-dark flex items-center justify-center">
                <Building2 className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-semibold tracking-tight text-nordic-dark dark:text-white">
                LuxeEstate
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 relative group',
                  link.active
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {link.label}
                <span className={cn(
                  'absolute bottom-0 left-4 right-4 h-0.5 bg-primary transition-all duration-300 rounded-full',
                  link.active ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                )} />
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden sm:inline-flex text-muted-foreground hover:text-primary transition-all duration-300 hover:bg-muted/60 rounded-full"
            >
              <Search className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:bg-muted/60 relative rounded-full"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background animate-pulse"></span>
            </Button>
            <div className="h-8 w-px bg-border/40 mx-1 md:mx-2" />
          </div>
        </div>
      </div>
    </nav>
  );
};
