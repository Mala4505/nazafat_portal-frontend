import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {
    logout
  } = useAuth();
  const location = useLocation();
  const navItems = [{
    name: 'Upload',
    path: '/upload'
  }, {
    name: 'Gallery',
    path: '/gallery'
  }, {
    name: 'Categories',
    path: '/categories'
  }, {
    name: 'Reports',
    path: '/reports'
  }];
  const isActive = (path: string) => location.pathname === path;
  return <nav className="bg-card border-b border-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold text-primary">Nazafat</span>
              <span className="text-xl font-bold text-foreground ml-1">
                Khidmat
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            {navItems.map(item => <Link key={item.path} to={item.path} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(item.path) ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted/10 hover:text-foreground'}`}>
                {item.name}
              </Link>)}
          </div>

          <button onClick={logout} className="ml-4 p-2 text-muted-foreground hover:text-destructive transition-colors" aria-label="Logout">
            <LogOut className="w-5 h-5" />
          </button>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => {
            setIsMenuOpen(!isMenuOpen);
          }} className="inline-flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary" aria-expanded={isMenuOpen}>
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <X className="block h-6 w-6" aria-hidden="true" /> : <Menu className="block h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && <div className="md:hidden bg-card border-b border-border">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map(item => <Link key={item.path} to={item.path} onClick={() => {
          setIsMenuOpen(false);
        }} className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(item.path) ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted/10 hover:text-foreground'}`}>
                {item.name}
              </Link>)}
            <button onClick={() => {
          logout();
          setIsMenuOpen(false);
        }} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-destructive hover:bg-destructive/10">
              Logout
            </button>
          </div>
        </div>}
    </nav>;
}