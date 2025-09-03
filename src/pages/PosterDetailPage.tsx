import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Star, 
  ShoppingCart, 
  Share2, 
  ArrowLeft,
  Plus,
  Minus,
  Truck,
  Shield,
  RotateCcw
} from 'lucide-react';
import { Poster } from '../types';
import { useCart } from '../contexts/CartContext';
import toast from 'react-hot-toast';

const PosterDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [poster, setPoster] = useState<Poster | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('A4');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();

  // Mock data - replace with actual API call
  const mockPoster: Poster = {
    id: '1',
    title: 'Neon Dreams',
    description: 'Transform your space with this stunning neon-inspired poster. Perfect for bedrooms, dorm rooms, or any space that needs a pop of vibrant color. This design captures the essence of modern digital aesthetics with its bold gradients and futuristic vibe.',
    price: 29.99,
    image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'aesthetic',
    tags: ['neon', 'vibrant', 'modern', 'digital', 'futuristic'],
    sizes: [
      { size: 'A4', price_modifier: 0 },
      { size: 'A3', price_modifier: 10 },
      { size: 'A2', price_modifier: 20 },
      { size: 'A1', price_modifier: 35 },
    ],
    stock: 50,
    rating: 4.8,
    reviews_count: 124,
    trending: true,
    featured: true,
    created_at: '2025-01-01T00:00:00Z',
  };

  const mockImages = [
    'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=800',
  ];

  const mockReviews = [
    {
      id: '1',
      user: { name: 'Alex Chen', avatar: '' },
      rating: 5,
      comment: 'Absolutely love this poster! The colors are so vibrant and it looks amazing in my room.',
      created_at: '2025-01-15T00:00:00Z',
    },
    {
      id: '2',
      user: { name: 'Maya Patel', avatar: '' },
      rating: 4,
      comment: 'Great quality print, fast shipping. Exactly what I was looking for!',
      created_at: '2025-01-14T00:00:00Z',
    },
  ];

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setPoster(mockPoster);
      setLoading(false);
    }, 500);
  }, [id]);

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

  if (!poster) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Poster not found
          </h2>
          <Link
            to="/catalog"
            className="text-purple-600 dark:text-purple-400 hover:underline"
          >
            Back to catalog
          </Link>
        </div>
      </div>
    );
  }

  const currentPrice = poster.price + (poster.sizes.find(s => s.size === selectedSize)?.price_modifier || 0);
  const totalPrice = currentPrice * quantity;

  const handleAddToCart = () => {
    addToCart(poster, selectedSize, quantity);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist', {
      icon: isWishlisted ? '💔' : '❤️',
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: poster.title,
        text: poster.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-8"
        >
          <Link to="/" className="hover:text-purple-600 dark:hover:text-purple-400">
            Home
          </Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-purple-600 dark:hover:text-purple-400">
            Catalog
          </Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">{poster.title}</span>
        </motion.div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/catalog"
            className="inline-flex items-center space-x-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Catalog</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="sticky top-24">
              <div className="relative mb-4 rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img
                  src={mockImages[selectedImage]}
                  alt={poster.title}
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col space-y-2">
                  {poster.trending && (
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Trending
                    </span>
                  )}
                  {poster.featured && (
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                  <button
                    onClick={handleWishlist}
                    className={`p-3 rounded-full backdrop-blur-sm transition-all duration-200 ${
                      isWishlisted
                        ? 'bg-red-500/90 text-white'
                        : 'bg-white/90 text-gray-600 hover:bg-red-500/90 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-3 rounded-full bg-white/90 text-gray-600 hover:bg-purple-500/90 hover:text-white backdrop-blur-sm transition-all duration-200"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex space-x-3">
                {mockImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === index
                        ? 'border-purple-500'
                        : 'border-gray-200 dark:border-gray-700 hover:border-purple-400'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${poster.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {poster.title}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(poster.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300 dark:text-gray-600'
                      }`}
                    />
                  ))}
                  <span className="text-gray-600 dark:text-gray-400 ml-2">
                    {poster.rating} ({poster.reviews_count} reviews)
                  </span>
                </div>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600 dark:text-gray-400 capitalize">
                  {poster.category}
                </span>
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6">
                {poster.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {poster.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                  ${totalPrice.toFixed(2)}
                </span>
                {quantity > 1 && (
                  <span className="text-gray-600 dark:text-gray-400">
                    ${currentPrice.toFixed(2)} each
                  </span>
                )}
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Size
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {poster.sizes.map(size => (
                    <button
                      key={size.size}
                      onClick={() => setSelectedSize(size.size)}
                      className={`p-3 rounded-lg border transition-all duration-200 ${
                        selectedSize === size.size
                          ? 'bg-purple-500 text-white border-purple-500'
                          : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-purple-400'
                      }`}
                    >
                      <div className="font-medium">{size.size}</div>
                      {size.price_modifier > 0 && (
                        <div className="text-xs opacity-75">
                          +${size.price_modifier}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Quantity
                </h3>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-xl font-semibold text-gray-900 dark:text-white w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-semibold text-lg group"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>

              {/* Stock Info */}
              <div className="mt-4 text-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {poster.stock} in stock
                </span>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Truck, title: 'Free Shipping', subtitle: 'On orders over $50' },
                { icon: Shield, title: 'Quality Guarantee', subtitle: '100% satisfaction' },
                { icon: RotateCcw, title: 'Easy Returns', subtitle: '30-day return policy' },
              ].map((feature, index) => (
                <div
                  key={feature.title}
                  className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                >
                  <feature.icon className="w-6 h-6 text-purple-500" />
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white text-sm">
                      {feature.title}
                    </div>
                    <div className="text-gray-600 dark:text-gray-400 text-xs">
                      {feature.subtitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Customer Reviews
          </h2>
          
          <div className="space-y-6">
            {mockReviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {review.user.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {review.user.name}
                      </h4>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300 dark:text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {review.comment}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PosterDetailPage;