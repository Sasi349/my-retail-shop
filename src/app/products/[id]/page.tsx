'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { AppLayout } from '@/components/layout/AppLayout';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Package, AlertCircle, XCircle, IndianRupee } from 'lucide-react';
import { products } from '@/data/products';
import { categories } from '@/data/categories';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [isOpen, setIsOpen] = useState(true);
  const router = useRouter();
  const resolvedParams = use(params);
  
  const product = products.find(p => p.id === resolvedParams.id);

  useEffect(() => {
    if (!product) {
      router.push('/products');
    }
  }, [product, router]);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => router.push('/products'), 300);
  };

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
        return <Package className="w-5 h-5 text-green-600" />;
      case 'low-stock':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      case 'out-of-stock':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId)?.name || 'Unknown';
  };

  if (!product) {
    return null;
  }

  return (
    <AppLayout>
      <div className="p-4">
        <Button
          variant="ghost"
          onClick={() => router.push('/products')}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Button>
      </div>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent side="bottom" className="h-[85vh] rounded-t-xl">
          <SheetHeader className="px-4 pt-4">
            <SheetTitle className="text-left text-xl font-bold text-gray-900">
              Product Details
            </SheetTitle>
          </SheetHeader>

          <div className="px-4 py-6 space-y-6 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h2>
                  {product.brand && (
                    <p className="text-lg text-gray-600 mb-1">{product.brand}</p>
                  )}
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(product.status)}
                    {getStatusBadge(product.status)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-600 mb-1">SKU</h3>
                  <p className="text-lg font-semibold text-gray-900">{product.sku}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-600 mb-1">Category</h3>
                  <Badge variant="secondary" className="text-sm">
                    {getCategoryName(product.categoryId)}
                  </Badge>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <h3 className="text-sm font-medium text-blue-600 mb-1">Price</h3>
                  <div className="flex items-baseline">
                    <IndianRupee className="w-5 h-5 text-blue-600 mr-1" />
                    <p className="text-2xl font-bold text-blue-900">{product.price}</p>
                    <span className="text-sm text-blue-700 ml-1">per {product.unit}</span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-600 mb-1">Stock Level</h3>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-2xl font-bold text-gray-900">{product.stock}</p>
                    <span className="text-sm text-gray-600">{product.unit}</span>
                  </div>
                  {product.status === 'low-stock' && (
                    <p className="text-sm text-orange-600 mt-2">
                      ⚠️ Low stock - consider reordering soon
                    </p>
                  )}
                  {product.status === 'out-of-stock' && (
                    <p className="text-sm text-red-600 mt-2">
                      ❌ Out of stock - reorder immediately
                    </p>
                  )}
                  {product.status === 'in-stock' && (
                    <p className="text-sm text-green-600 mt-2">
                      ✅ Stock level is healthy
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="text-sm text-gray-500 text-center">
                Swipe down to close
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </AppLayout>
  );
}
