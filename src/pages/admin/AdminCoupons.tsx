import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  X,
  Save,
  Percent,
  DollarSign,
  Calendar,
  Users,
  Tag,
  Copy,
  CheckCircle
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Coupon } from '../../types';
import toast from 'react-hot-toast';

const couponSchema = z.object({
  code: z.string().min(3, 'Code must be at least 3 characters').max(20, 'Code must be less than 20 characters'),
  discount_type: z.enum(['percentage', 'fixed']),
  discount_value: z.number().min(0.01, 'Discount value must be greater than 0'),
  min_order_amount: z.number().min(0).optional(),
  max_uses: z.number().min(1).optional(),
  expires_at: z.string().optional(),
  active: z.boolean(),
});

type CouponFormData = z.infer<typeof couponSchema>;

const AdminCoupons: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<CouponFormData>({
    resolver: zodResolver(couponSchema),
    defaultValues: {
      discount_type: 'percentage',
      active: true,
    },
  });

  const discountType = watch('discount_type');

  // Mock data
  const mockCoupons: Coupon[] = [
    {
      id: '1',
      code: 'WELCOME10',
      discount_type: 'percentage',
      discount_value: 10,
      min_order_amount: 25,
      max_uses: 100,
      used_count: 23,
      expires_at: '2025-12-31T23:59:59Z',
      active: true,
      created_at: '2025-01-01T00:00:00Z',
    },
    {
      id: '2',
      code: 'FREESHIP',
      discount_type: 'fixed',
      discount_value: 5.99,
      min_order_amount: 30,
      max_uses: 500,
      used_count: 156,
      expires_at: '2025-06-30T23:59:59Z',
      active: true,
      created_at: '2025-01-05T00:00:00Z',
    },
    {
      id: '3',
      code: 'SUMMER25',
      discount_type: 'percentage',
      discount_value: 25,
      min_order_amount: 50,
      max_uses: 200,
      used_count: 89,
      expires_at: '2025-08-31T23:59:59Z',
      active: false,
      created_at: '2025-01-10T00:00:00Z',
    },
  ];

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setCoupons(mockCoupons);
      setLoading(false);
    }, 500);

    // Check if we should open add modal
    if (searchParams.get('action') === 'add') {
      setShowModal(true);
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  const filteredCoupons = coupons.filter(coupon => {
    const matchesSearch = coupon.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && coupon.active) ||
                         (statusFilter === 'inactive' && !coupon.active) ||
                         (statusFilter === 'expired' && coupon.expires_at && new Date(coupon.expires_at) < new Date());
    
    return matchesSearch && matchesStatus;
  });

  const handleAddCoupon = () => {
    setEditingCoupon(null);
    reset({
      code: '',
      discount_type: 'percentage',
      discount_value: 0,
      min_order_amount: undefined,
      max_uses: undefined,
      expires_at: '',
      active: true,
    });
    setShowModal(true);
  };

  const handleEditCoupon = (coupon: Coupon) => {
    setEditingCoupon(coupon);
    reset({
      code: coupon.code,
      discount_type: coupon.discount_type,
      discount_value: coupon.discount_value,
      min_order_amount: coupon.min_order_amount,
      max_uses: coupon.max_uses,
      expires_at: coupon.expires_at ? new Date(coupon.expires_at).toISOString().split('T')[0] : '',
      active: coupon.active,
    });
    setShowModal(true);
  };

  const handleDeleteCoupon = (couponId: string) => {
    if (confirm('Are you sure you want to delete this coupon?')) {
      setCoupons(coupons.filter(c => c.id !== couponId));
      toast.success('Coupon deleted successfully');
    }
  };

  const toggleCouponStatus = (couponId: string) => {
    setCoupons(coupons.map(coupon => 
      coupon.id === couponId ? { ...coupon, active: !coupon.active } : coupon
    ));
    toast.success('Coupon status updated');
  };

  const copyCouponCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success('Coupon code copied to clipboard!');
  };

  const generateRandomCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const onSubmit = async (data: CouponFormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const couponData = {
      ...data,
      used_count: 0,
      expires_at: data.expires_at ? new Date(data.expires_at).toISOString() : undefined,
      created_at: new Date().toISOString(),
    };

    if (editingCoupon) {
      setCoupons(coupons.map(c => c.id === editingCoupon.id ? { ...c, ...couponData } : c));
      toast.success('Coupon updated successfully');
    } else {
      const newCoupon = {
        id: Date.now().toString(),
        ...couponData,
      } as Coupon;
      setCoupons([newCoupon, ...coupons]);
      toast.success('Coupon created successfully');
    }

    setShowModal(false);
    setEditingCoupon(null);
  };

  const isExpired = (expiresAt?: string) => {
    return expiresAt && new Date(expiresAt) < new Date();
  };

  const getUsagePercentage = (coupon: Coupon) => {
    if (!coupon.max_uses) return 0;
    return (coupon.used_count / coupon.max_uses) * 100;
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
              Coupon Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {filteredCoupons.length} coupons found
            </p>
          </div>

          <button
            onClick={handleAddCoupon}
            className="mt-4 lg:mt-0 flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-semibold"
          >
            <Plus className="w-5 h-5" />
            <span>Create Coupon</span>
          </button>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { 
              title: 'Total Coupons', 
              value: coupons.length, 
              icon: Tag, 
              color: 'from-blue-500 to-cyan-500' 
            },
            { 
              title: 'Active Coupons', 
              value: coupons.filter(c => c.active && !isExpired(c.expires_at)).length, 
              icon: CheckCircle, 
              color: 'from-green-500 to-emerald-500' 
            },
            { 
              title: 'Total Uses', 
              value: coupons.reduce((sum, c) => sum + c.used_count, 0), 
              icon: Users, 
              color: 'from-purple-500 to-pink-500' 
            },
            { 
              title: 'Expired', 
              value: coupons.filter(c => isExpired(c.expires_at)).length, 
              icon: Calendar, 
              color: 'from-orange-500 to-red-500' 
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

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
                placeholder="Search coupons..."
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </motion.div>

        {/* Coupons Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCoupons.map((coupon, index) => (
            <motion.div
              key={coupon.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Coupon Header */}
              <div className={`p-6 bg-gradient-to-r ${
                coupon.active && !isExpired(coupon.expires_at)
                  ? 'from-purple-500 to-pink-500'
                  : 'from-gray-400 to-gray-500'
              } text-white relative`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Tag className="w-5 h-5" />
                    <span className="font-bold text-lg">{coupon.code}</span>
                  </div>
                  <button
                    onClick={() => copyCouponCode(coupon.code)}
                    className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors duration-200"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex items-center space-x-2">
                  {coupon.discount_type === 'percentage' ? (
                    <Percent className="w-4 h-4" />
                  ) : (
                    <DollarSign className="w-4 h-4" />
                  )}
                  <span className="text-2xl font-bold">
                    {coupon.discount_type === 'percentage' 
                      ? `${coupon.discount_value}%`
                      : `$${coupon.discount_value}`
                    } OFF
                  </span>
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {isExpired(coupon.expires_at) ? (
                    <span className="bg-red-500/90 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Expired
                    </span>
                  ) : coupon.active ? (
                    <span className="bg-green-500/90 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Active
                    </span>
                  ) : (
                    <span className="bg-gray-500/90 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Inactive
                    </span>
                  )}
                </div>
              </div>

              {/* Coupon Details */}
              <div className="p-6">
                <div className="space-y-3 mb-4">
                  {coupon.min_order_amount && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Min Order:</span>
                      <span className="text-gray-900 dark:text-white font-medium">
                        ${coupon.min_order_amount}
                      </span>
                    </div>
                  )}
                  
                  {coupon.max_uses && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Usage:</span>
                        <span className="text-gray-900 dark:text-white font-medium">
                          {coupon.used_count} / {coupon.max_uses}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${getUsagePercentage(coupon)}%` }}
                        />
                      </div>
                    </div>
                  )}
                  
                  {coupon.expires_at && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Expires:</span>
                      <span className={`font-medium ${
                        isExpired(coupon.expires_at)
                          ? 'text-red-500'
                          : 'text-gray-900 dark:text-white'
                      }`}>
                        {new Date(coupon.expires_at).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditCoupon(coupon)}
                    className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                  
                  <button
                    onClick={() => toggleCouponStatus(coupon.id)}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                      coupon.active
                        ? 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50'
                        : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50'
                    }`}
                  >
                    {coupon.active ? (
                      <>
                        <X className="w-4 h-4" />
                        <span>Disable</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>Enable</span>
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={() => handleDeleteCoupon(coupon.id)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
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
                    {editingCoupon ? 'Edit Coupon' : 'Create New Coupon'}
                  </h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
                  {/* Coupon Code */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Coupon Code
                    </label>
                    <div className="flex space-x-2">
                      <input
                        {...register('code')}
                        type="text"
                        className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 uppercase"
                        placeholder="ENTER CODE"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const randomCode = generateRandomCode();
                          reset({ ...watch(), code: randomCode });
                        }}
                        className="px-4 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors duration-200 font-medium"
                      >
                        Generate
                      </button>
                    </div>
                    {errors.code && (
                      <p className="text-red-500 text-sm mt-1">{errors.code.message}</p>
                    )}
                  </div>

                  {/* Discount Type & Value */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Discount Type
                      </label>
                      <select
                        {...register('discount_type')}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="percentage">Percentage</option>
                        <option value="fixed">Fixed Amount</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Discount Value {discountType === 'percentage' ? '(%)' : '($)'}
                      </label>
                      <input
                        {...register('discount_value', { valueAsNumber: true })}
                        type="number"
                        step={discountType === 'percentage' ? '1' : '0.01'}
                        max={discountType === 'percentage' ? '100' : undefined}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder={discountType === 'percentage' ? '10' : '5.00'}
                      />
                      {errors.discount_value && (
                        <p className="text-red-500 text-sm mt-1">{errors.discount_value.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Optional Settings */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Minimum Order Amount ($)
                      </label>
                      <input
                        {...register('min_order_amount', { valueAsNumber: true })}
                        type="number"
                        step="0.01"
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder="Optional"
                      />
                      {errors.min_order_amount && (
                        <p className="text-red-500 text-sm mt-1">{errors.min_order_amount.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Maximum Uses
                      </label>
                      <input
                        {...register('max_uses', { valueAsNumber: true })}
                        type="number"
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder="Unlimited"
                      />
                      {errors.max_uses && (
                        <p className="text-red-500 text-sm mt-1">{errors.max_uses.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Expiry Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Expiry Date (Optional)
                    </label>
                    <input
                      {...register('expires_at')}
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Active Toggle */}
                  <div className="flex items-center space-x-3">
                    <input
                      {...register('active')}
                      type="checkbox"
                      className="sr-only"
                    />
                    <button
                      type="button"
                      onClick={() => reset({ ...watch(), active: !watch('active') })}
                      className={`w-12 h-6 rounded-full transition-all duration-200 ${
                        watch('active')
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                          : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 ${
                        watch('active') ? 'translate-x-6' : 'translate-x-0.5'
                      }`} />
                    </button>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      Active Coupon
                    </span>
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
                      <span>{editingCoupon ? 'Update' : 'Create'} Coupon</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {filteredCoupons.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Tag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No coupons found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Create your first coupon to start offering discounts to customers
            </p>
            <button
              onClick={handleAddCoupon}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-medium"
            >
              <Plus className="w-5 h-5" />
              <span>Create First Coupon</span>
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminCoupons;