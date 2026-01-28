'use client';

import { useState, useMemo } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Filter, Package, AlertCircle, XCircle } from 'lucide-react';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import { useRouter } from 'next/navigation';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const router = useRouter();

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.brand?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.categoryId === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <Badge className="bg-green-100 text-green-800 border-green-200">In Stock</Badge>;
      case 'low-stock':
        return <Badge className="bg-orange-100 text-orange-800 border-orange-200">Low Stock</Badge>;
      case 'out-of-stock':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Out of Stock</Badge>;
      default:
        return null;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <Package className="w-4 h-4 text-green-600" />;
      case 'low-stock':
        return <AlertCircle className="w-4 h-4 text-orange-600" />;
      case 'out-of-stock':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId)?.name || 'Unknown';
  };

  const handleProductClick = (productId: string) => {
    router.push(`/products/${productId}`);
  };

  return (
    <AppLayout>
      <div className="p-4 space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Products</h2>
          <p className="text-sm text-gray-600 mt-1">Manage your inventory</p>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4"
            />
          </div>

          <div className="flex space-x-2 overflow-x-auto pb-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className="whitespace-nowrap"
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap"
              >
                <span className="mr-1">{category.icon}</span>
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="text-sm text-secondary">
          {filteredProducts.length} products found
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id} 
              className="cursor-pointer overflow-hidden rounded-2xl border-0 shadow-custom hover:shadow-custom-hover transition-all duration-300 ease-out active:scale-[0.98] bg-card flex flex-col h-full"
              onClick={() => handleProductClick(product.id)}
            >
              <CardContent className="p-5 flex flex-col flex-grow">
                <div className="flex items-start justify-between mb-4 flex-grow">
                  <div className="flex-1 pr-3 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-primary leading-tight mb-2 tracking-tight line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed">
                      {product.brand && <span className="font-medium truncate block">{product.brand}</span>}
                      {product.brand && ' • '}
                      <span className="text-xs text-muted">SKU: {product.sku}</span>
                    </p>
                  </div>
                  
                  <div className="flex-shrink-0 ml-2">
                    {product.status === 'in-stock' && (
                      <div className="inline-flex items-center px-2 py-1.5 rounded-full bg-success-bg border border-success/20 whitespace-nowrap">
                        <Package className="w-3 h-3 text-success mr-1" />
                        <span className="text-xs font-semibold text-success">In Stock</span>
                      </div>
                    )}
                    {product.status === 'low-stock' && (
                      <div className="inline-flex items-center px-2 py-1.5 rounded-full bg-warning-bg border border-warning/20 whitespace-nowrap">
                        <AlertCircle className="w-3 h-3 text-warning mr-1" />
                        <span className="text-xs font-semibold text-warning">Low Stock</span>
                      </div>
                    )}
                    {product.status === 'out-of-stock' && (
                      <div className="inline-flex items-center px-2 py-1.5 rounded-full bg-error-bg border border-error/20 whitespace-nowrap">
                        <XCircle className="w-3 h-3 text-error mr-1" />
                        <span className="text-xs font-semibold text-error">Out of Stock</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between gap-3 mt-auto">
                  <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-muted border border-custom flex-shrink-0">
                    <span className="text-xs font-medium text-secondary truncate max-w-[120px]">
                      {getCategoryName(product.categoryId)}
                    </span>
                  </div>
                  
                  <div className="flex items-baseline space-x-1 flex-shrink-0">
                    <span className="text-sm font-bold text-primary">₹</span>
                    <span className="text-xl sm:text-2xl font-bold text-primary tracking-tight">
                      {product.price}
                    </span>
                    <span className="text-xs sm:text-sm text-muted ml-1 whitespace-nowrap">
                      {product.stock} {product.unit}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-8">
            <Package className="w-12 h-12 text-muted mx-auto mb-3" />
            <p className="text-secondary">No products found</p>
            <p className="text-sm text-muted mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
