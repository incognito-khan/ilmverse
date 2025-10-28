import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, Home, Search, BookText } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">IlmVerse</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'text-primary' : 'text-foreground/60 transition-colors hover:text-foreground/80')}>
            Home
          </NavLink>
          <NavLink to="/quran" className={({ isActive }) => (isActive ? 'text-primary' : 'text-foreground/60 transition-colors hover:text-foreground/80')}>
            Qur'an
          </NavLink>
          <NavLink to="/hadith" className={({ isActive }) => (isActive ? 'text-primary' : 'text-foreground/60 transition-colors hover:text-foreground/80')}>
            Hadith
          </NavLink>
        </nav>
        <div className="flex items-center space-x-4">
          <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full rounded-md border border-input bg-transparent pl-9 pr-4 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring md:w-[200px] lg:w-[300px]"
            />
          </form>
          <ThemeToggle />
        </div>
      </div>
      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border/40 bg-background/95 p-2">
          <div className="grid grid-cols-4 gap-2">
              <NavLink to="/" className={({ isActive }) => `flex flex-col items-center justify-center p-2 rounded-md ${isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
                  <Home className="h-5 w-5" />
                  <span className="text-xs mt-1">Home</span>
              </NavLink>
              <NavLink to="/quran" className={({ isActive }) => `flex flex-col items-center justify-center p-2 rounded-md ${isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
                  <BookOpen className="h-5 w-5" />
                  <span className="text-xs mt-1">Qur'an</span>
              </NavLink>
              <NavLink to="/hadith" className={({ isActive }) => `flex flex-col items-center justify-center p-2 rounded-md ${isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
                  <BookText className="h-5 w-5" />
                  <span className="text-xs mt-1">Hadith</span>
              </NavLink>
              <NavLink to="/search" className={({ isActive }) => `flex flex-col items-center justify-center p-2 rounded-md ${isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
                  <Search className="h-5 w-5" />
                  <span className="text-xs mt-1">Search</span>
              </NavLink>
          </div>
      </div>
    </header>
  );
};

export default Header;
