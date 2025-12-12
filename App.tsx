import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowCard } from './components/ShowCard';
import { VideoModal } from './components/VideoModal';
import { shows } from './data';
import { Show, ViewState } from './types';

function App() {
  const [currentView, setView] = useState<ViewState>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShow, setSelectedShow] = useState<Show | null>(null);

  // Filter shows based on view and search query
  const filteredShows = useMemo(() => {
    let result = shows;

    // Filter by category based on ViewState
    if (currentView === 'movies') {
      result = result.filter(s => s.category === 'Movie');
    } else if (currentView === 'series') {
      result = result.filter(s => s.category === 'Series');
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        s => 
          s.title.toLowerCase().includes(query) || 
          s.category.toLowerCase().includes(query)
      );
    }

    return result;
  }, [currentView, searchQuery]);

  // Featured show for Hero (Just take the first one or random)
  const featuredShow = shows[0];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500 selection:text-white">
      
      <Navbar 
        currentView={currentView} 
        setView={setView} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content */}
      <main className="pb-20">
        
        {/* Only show Hero on Home view and when not searching */}
        {currentView === 'home' && !searchQuery && (
          <Hero featuredShow={featuredShow} onPlay={setSelectedShow} />
        )}

        {/* Content Grid */}
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${currentView === 'home' && !searchQuery ? 'mt-[-80px] relative z-10' : 'pt-24'}`}>
          
          {/* Section Title */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              {searchQuery 
                ? `Search Results for "${searchQuery}"` 
                : currentView === 'home' 
                  ? 'Trending Now' 
                  : currentView === 'movies' 
                    ? 'All Movies' 
                    : 'TV Series'
              }
            </h2>
          </div>

          {/* Grid */}
          {filteredShows.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {filteredShows.map((show) => (
                <ShowCard key={show.id} show={show} onPlay={setSelectedShow} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <p className="text-xl">No content found matching your criteria.</p>
              <button 
                onClick={() => {setSearchQuery(''); setView('home');}}
                className="mt-4 text-indigo-400 hover:text-indigo-300 underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-white/5 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500">
          <p className="mb-2">&copy; 2024 Doraemon Ever. All rights reserved.</p>
          <p className="text-sm">Watch Tamil Movies & Episodes</p>
        </div>
      </footer>

      {/* Video Player Modal */}
      <VideoModal 
        show={selectedShow} 
        onClose={() => setSelectedShow(null)} 
      />
      
    </div>
  );
}

export default App;
