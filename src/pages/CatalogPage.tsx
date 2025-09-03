import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import PosterCard from '../components/PosterCard';
import FilterSidebar from '../components/FilterSidebar';
import { Poster } from '../types';

const CatalogPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [posters, setPosters] = useState<Poster[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  // Mock data - replace with actual API calls
  const mockPosters: Poster[] = [
    {
      id: '1',
      title: 'Neon Dreams',
      description: 'A vibrant neon-inspired poster perfect for modern spaces',
      price: 29.99,
      image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'aesthetic',
      tags: ['neon', 'vibrant', 'modern'],
      sizes: [
        { size: 'A4', price_modifier: 0 },
        { size: 'A3', price_modifier: 10 },
        { size: 'A2', price_modifier: 20 },
      ],
      stock: 50,
      rating: 4.8,
      reviews_count: 124,
      trending: true,
      featured: true,
      created_at: '2025-01-01T00:00:00Z',
    },
    {
      id: '2',
      title: 'Minimalist Quote',
      description: 'Inspirational quote in clean, minimalist design',
      price: 19.99,
      image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'quotes',
      tags: ['minimalist', 'inspiration', 'typography'],
      sizes: [
        { size: 'A4', price_modifier: 0 },
        { size: 'A3', price_modifier: 8 },
        { size: 'A2', price_modifier: 15 },
      ],
      stock: 75,
      rating: 4.9,
      reviews_count: 89,
      trending: false,
      featured: true,
      created_at: '2025-01-02T00:00:00Z',
    },
    {
      id: '3',
      title: 'Anime Sunset',
      description: 'Beautiful anime-style sunset landscape',
      price: 34.99,
      image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'anime',
      tags: ['anime', 'sunset', 'landscape'],
      sizes: [
        { size: 'A4', price_modifier: 0 },
        { size: 'A3', price_modifier: 12 },
        { size: 'A2', price_modifier: 25 },
      ],
      stock: 30,
      rating: 4.7,
      reviews_count: 156,
      trending: true,
      featured: false,
      created_at: '2025-01-03T00:00:00Z',
    },
    {
      id: '4',
      title: 'Retro Vibes',
      description: 'Nostalgic retro design with vintage colors',
      price: 24.99,
      image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'aesthetic',
      tags: ['retro', 'vintage', 'nostalgic'],
      sizes: [
        { size: 'A4', price_modifier: 0 },
        { size: 'A3', price_modifier: 10 },
        { size: 'A2', price_modifier: 18 },
      ],
      stock: 40,
      rating: 4.6,
      reviews_count: 67,
      trending: false,
      featured: false,
      created_at: '2025-01-04T00:00:00Z',
    },
  ];

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setPosters(mockPosters);
      setLoading(false);
    }, 1000);
  }, [searchParams]);

  const filteredPosters = posters.filter(poster => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const trending = searchParams.get('trending');
    const featured = searchParams.get('featured');

    if (category && poster.category !== category) return false;
    if (search && !poster.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (trending === 'true' && !poster.trending) return false;
    if (featured === 'true' && !poster.featured) return false;

    return true;
  });

  const sortedPosters = [...filteredPosters].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      default:
        return b.featured ? 1 : -1;
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Poster Collection
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {filteredPosters.length} posters found
            </p>
          </div>

          <div className="flex items-center space-x-4 mt-4 lg:mt-0">
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>

            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors duration-200 ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-sm'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors duration-200 ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-sm'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors duration-200"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 flex-shrink-0`}>
            <FilterSidebar />
          </div>

          {/* Posters Grid */}
          <div className="flex-1">
            {sortedPosters.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No posters found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your filters or search terms
                </p>
              </div>
            ) : (
              <motion.div
                layout
                className={`grid gap-6 ${
                  viewMode === 'grid'
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                    : 'grid-cols-1'
                }`}
              >
                {sortedPosters.map((poster, index) => (
                  <motion.div
                    key={poster.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <PosterCard poster={poster} viewMode={viewMode} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;