import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Star,
  TrendingUp,
  X,
  Save,
  Upload,
  Tag
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Poster } from '../../types';
import toast from 'react-hot-toast';

const posterSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  category: z.string().min(1, 'Category is required'),
  tags: z.string().min(1, 'At least one tag is required'),
  stock: z.number().min(0, 'Stock cannot be negative'),
  featured: z.boolean(),
  trending: z.boolean(),
});

type PosterFormData = z.infer<typeof posterSchema>;

const AdminPosters: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posters, setPosters] = useState<Poster[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingPoster, setEditingPoster] = useState<Poster | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<PosterFormData>({
    resolver: zodResolver(posterSchema),
    defaultValues: {
      featured: false,
      trending: false,
    },
  });

  // Mock data
  const mockPosters: Poster[] = [
    {
      id: '1',
      title: 'Neon Dreams',
      description: 'A vibrant neon-inspired poster perfect for modern spaces',
      price: 29.99,
      image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=400',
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
      image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=400',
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
      image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=400',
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
  ];

  const categories = ['all', 'aesthetic', 'anime', 'quotes', 'music', 'nature', 'minimalist'];

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setPosters(mockPosters);
      setLoading(false);
    }, 500);

    // Check if we should open add modal
    if (searchParams.get('action') === 'add') {
      setShowModal(true);
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  const filteredPosters = posters.filter(poster => {
    const matchesSearch = poster.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         poster.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || poster.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleAddPoster = () => {
    setEditingPoster(null);
    reset({
      title: '',
      description: '',
      price: 0,
      category: '',
      tags: '',
      stock: 0,
      featured: false,
      trending: false,
    });
    setShowModal(true);
  };

  const handleEditPoster = (poster: Poster) => {
    setEditingPoster(poster);
    reset({
      title: poster.title,
      description: poster.description,
      price: poster.price,
      category: poster.category,
      tags: poster.tags.join(', '),
      stock: poster.stock,
      featured: poster.featured,
      trending: poster.trending,
    });
    setShowModal(true);
  };

  const handleDeletePoster = (posterId: string) => {
    if (confirm('Are you sure you want to delete this poster?')) {
      setPosters(posters.filter(p => p.id !== posterId));
      toast.success('Poster deleted successfully');
    }
  };

  const onSubmit = async (data: PosterFormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const posterData = {
      ...data,
      tags: data.tags.split(',').map(tag => tag.trim()),
      image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=400',
      sizes: [
        { size: 'A4', price_modifier: 0 },
        { size: 'A3', price_modifier: 10 },
        { size: 'A2', price_modifier: 20 },
      ],
      rating: 0,
      reviews_count: 0,
      created_at: new Date().toISOString(),
    };

    if (editingPoster) {
      setPosters(posters.map(p => p.id === editingPoster.id ? { ...p, ...posterData } : p));
      toast.success('Poster updated successfully');
    } else {
      const newPoster = {
        id: Date.now().toString(),
        ...posterData,
      } as Poster;
      setPosters([newPoster, ...posters]);
      toast.success('Poster added successfully');
    }

    setShowModal(false);
    setEditingPoster(null);
  };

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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Manage Posters
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {filteredPosters.length} posters found
            </p>
          </div>

          <button
            onClick={handleAddPoster}
            className="mt-4 lg:mt-0 flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-semibold"
          >
            <Plus className="w-5 h-5" />
            <span>Add New Poster</span>
          </button>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posters..."
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Posters Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredPosters.map((poster, index) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative">
                <img
                  src={poster.image_url}
                  alt={poster.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col space-y-1">
                  {poster.trending && (
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </span>
                  )}
                  {poster.featured && (
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    onClick={() => handleEditPoster(poster)}
                    className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 backdrop-blur-sm transition-colors duration-200"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeletePoster(poster.id)}
                    className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 backdrop-blur-sm transition-colors duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                  {poster.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                  {poster.description}
                </p>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-bold text-purple-600 dark:text-purple-400">
                    ${poster.price.toFixed(2)}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400 text-sm">
                    Stock: {poster.stock}
                  </span>
                </div>

                <div className="flex items-center space-x-2 mb-3">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-gray-600 dark:text-gray-400 text-sm">
                    {poster.rating} ({poster.reviews_count} reviews)
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {poster.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                  {poster.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs">
                      +{poster.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Add/Edit Modal */}
        <AnimatePresence>
          {showModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {editingPoster ? 'Edit Poster' : 'Add New Poster'}
                  </h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Poster Image
                    </label>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-purple-400 transition-colors duration-200">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 dark:text-gray-400 mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm">
                        PNG, JPG up to 10MB
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Title
                      </label>
                      <input
                        {...register('title')}
                        type="text"
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder="Enter poster title"
                      />
                      {errors.title && (
                        <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Price ($)
                      </label>
                      <input
                        {...register('price', { valueAsNumber: true })}
                        type="number"
                        step="0.01"
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder="0.00"
                      />
                      {errors.price && (
                        <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      {...register('description')}
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter poster description"
                    />
                    {errors.description && (
                      <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Category
                      </label>
                      <select
                        {...register('category')}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Select category</option>
                        {categories.slice(1).map(category => (
                          <option key={category} value={category}>
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                          </option>
                        ))}
                      </select>
                      {errors.category && (
                        <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Stock
                      </label>
                      <input
                        {...register('stock', { valueAsNumber: true })}
                        type="number"
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder="0"
                      />
                      {errors.stock && (
                        <p className="text-red-500 text-sm mt-1">{errors.stock.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Tags (comma separated)
                    </label>
                    <div className="relative">
                      <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        {...register('tags')}
                        type="text"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder="aesthetic, modern, colorful"
                      />
                    </div>
                    {errors.tags && (
                      <p className="text-red-500 text-sm mt-1">{errors.tags.message}</p>
                    )}
                  </div>

                  {/* Checkboxes */}
                  <div className="flex space-x-6">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        {...register('featured')}
                        type="checkbox"
                        className="sr-only"
                      />
                      <div className="w-5 h-5 bg-gray-200 dark:bg-gray-600 rounded border-2 border-gray-300 dark:border-gray-500 flex items-center justify-center">
                        <Star className="w-3 h-3 text-yellow-500 opacity-0" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">Featured</span>
                    </label>

                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        {...register('trending')}
                        type="checkbox"
                        className="sr-only"
                      />
                      <div className="w-5 h-5 bg-gray-200 dark:bg-gray-600 rounded border-2 border-gray-300 dark:border-gray-500 flex items-center justify-center">
                        <TrendingUp className="w-3 h-3 text-purple-500 opacity-0" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">Trending</span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-medium"
                    >
                      <Save className="w-4 h-4" />
                      <span>{editingPoster ? 'Update' : 'Add'} Poster</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminPosters;