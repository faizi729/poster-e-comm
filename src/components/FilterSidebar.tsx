import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const FilterSidebar: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [priceRange, setPriceRange] = useState([0, 100]);

  const categories = [
    'aesthetic', 'anime', 'quotes', 'music', 'nature', 'minimalist', 'retro', 'abstract'
  ];

  const sizes = ['A4', 'A3', 'A2', 'A1'];
  const ratings = [4, 3, 2, 1];

  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
    setPriceRange([0, 100]);
  };

  const activeFilters = Array.from(searchParams.entries()).filter(([key]) => 
    ['category', 'size', 'rating', 'trending', 'featured'].includes(key)
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Filters</h3>
        {activeFilters.length > 0 && (
          <button
            onClick={clearFilters}
            className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 text-sm font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Active Filters</h4>
          <div className="flex flex-wrap gap-2">
            {activeFilters.map(([key, value]) => (
              <motion.span
                key={`${key}-${value}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="inline-flex items-center space-x-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full text-sm"
              >
                <span className="capitalize">{value}</span>
                <button
                  onClick={() => updateFilter(key, null)}
                  className="hover:text-purple-900 dark:hover:text-purple-100"
                >
                  <X className="w-3 h-3" />
                </button>
              </motion.span>
            ))}
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Categories</h4>
        <div className="space-y-2">
          {categories.map(category => (
            <label key={category} className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="radio"
                name="category"
                value={category}
                checked={searchParams.get('category') === category}
                onChange={(e) => updateFilter('category', e.target.checked ? category : null)}
                className="sr-only"
              />
              <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                searchParams.get('category') === category
                  ? 'bg-purple-500 border-purple-500'
                  : 'border-gray-300 dark:border-gray-600 group-hover:border-purple-400'
              }`}>
                {searchParams.get('category') === category && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </div>
              <span className="text-gray-700 dark:text-gray-300 capitalize group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Price Range</h4>
        <div className="space-y-3">
          <input
            type="range"
            min="0"
            max="100"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>$0</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Sizes */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Sizes</h4>
        <div className="grid grid-cols-2 gap-2">
          {sizes.map(size => (
            <button
              key={size}
              onClick={() => updateFilter('size', searchParams.get('size') === size ? null : size)}
              className={`py-2 px-3 rounded-lg border transition-all duration-200 text-sm font-medium ${
                searchParams.get('size') === size
                  ? 'bg-purple-500 text-white border-purple-500'
                  : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-purple-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Minimum Rating</h4>
        <div className="space-y-2">
          {ratings.map(rating => (
            <label key={rating} className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={searchParams.get('rating') === rating.toString()}
                onChange={(e) => updateFilter('rating', e.target.checked ? rating.toString() : null)}
                className="sr-only"
              />
              <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                searchParams.get('rating') === rating.toString()
                  ? 'bg-purple-500 border-purple-500'
                  : 'border-gray-300 dark:border-gray-600 group-hover:border-purple-400'
              }`}>
                {searchParams.get('rating') === rating.toString() && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'
                    }`}
                  />
                ))}
                <span className="text-gray-600 dark:text-gray-400 text-sm ml-1">& up</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Special Filters */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Special</h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={searchParams.get('trending') === 'true'}
              onChange={(e) => updateFilter('trending', e.target.checked ? 'true' : null)}
              className="sr-only"
            />
            <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-200 ${
              searchParams.get('trending') === 'true'
                ? 'bg-purple-500 border-purple-500'
                : 'border-gray-300 dark:border-gray-600 group-hover:border-purple-400'
            }`}>
              {searchParams.get('trending') === 'true' && (
                <Check className="w-3 h-3 text-white" />
              )}
            </div>
            <span className="text-gray-700 dark:text-gray-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
              Trending
            </span>
          </label>
          
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={searchParams.get('featured') === 'true'}
              onChange={(e) => updateFilter('featured', e.target.checked ? 'true' : null)}
              className="sr-only"
            />
            <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-200 ${
              searchParams.get('featured') === 'true'
                ? 'bg-purple-500 border-purple-500'
                : 'border-gray-300 dark:border-gray-600 group-hover:border-purple-400'
            }`}>
              {searchParams.get('featured') === 'true' && (
                <Check className="w-3 h-3 text-white" />
              )}
            </div>
            <span className="text-gray-700 dark:text-gray-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
              Featured
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;