'use client';

import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  Package, 
  AlertTriangle,
  Plus,
  RefreshCw,
  ShoppingCart,
  BarChart3,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="p-4 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-primary">Dashboard</h2>
          <p className="text-sm text-secondary mt-1">Overview of your store performance</p>
        </div>

        {/* Section 1: KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Today's Sales Card */}
          <Card className="h-full flex flex-col bg-card border-custom rounded-xl shadow-custom hover:shadow-custom-hover transition-shadow duration-300">
            <CardContent className="flex-grow p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-secondary uppercase tracking-wide">Today's Sales</p>
                <div className="p-2 rounded-full bg-success-bg">
                  <TrendingUp className="w-5 h-5 text-success" />
                </div>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold text-primary tracking-tight">
                  ₹12,450
                </span>
                <span className="text-sm font-medium text-success bg-success-bg px-2 py-1 rounded-full">+10%</span>
              </div>
            </CardContent>
          </Card>

          {/* Total Products Card */}
          <Card className="h-full flex flex-col bg-card border-custom rounded-xl shadow-custom hover:shadow-custom-hover transition-shadow duration-300">
            <CardContent className="flex-grow p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-secondary uppercase tracking-wide">Total Products</p>
                <div className="p-2 rounded-full bg-primary/10">
                  <Package className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold text-primary tracking-tight">
                  48
                </span>
                <span className="text-sm font-medium text-secondary">products</span>
              </div>
            </CardContent>
          </Card>

          {/* Low Stock Items Card */}
          <Card className="h-full flex flex-col bg-card border-custom rounded-xl shadow-custom hover:shadow-custom-hover transition-shadow duration-300">
            <CardContent className="flex-grow p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-secondary uppercase tracking-wide">Low Stock Items</p>
                <div className="p-2 rounded-full bg-warning-bg">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                </div>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold text-primary tracking-tight">
                  6
                </span>
                <span className="text-sm font-medium text-warning">items</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Section 2: Activity + Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity (Span 2 columns) */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-custom rounded-xl shadow-custom">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-primary mb-4">Recent Activity</h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
                    <div className="flex items-center space-x-3 flex-grow min-w-0">
                      <div className="p-2 rounded-full bg-success-bg flex-shrink-0">
                        <TrendingUp className="w-4 h-4 text-success" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-medium text-primary truncate">New order received</p>
                        <p className="text-xs text-muted">2 minutes ago</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-success bg-success-bg px-2.5 py-1 rounded-full flex-shrink-0 ml-3">₹450</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
                    <div className="flex items-center space-x-3 flex-grow min-w-0">
                      <div className="p-2 rounded-full bg-primary/10 flex-shrink-0">
                        <Package className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-medium text-primary truncate">Stock updated</p>
                        <p className="text-xs text-muted">15 minutes ago</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-secondary bg-muted px-2.5 py-1 rounded-full flex-shrink-0 ml-3 truncate max-w-[120px]">
                      Basmati Rice +10kg
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
                    <div className="flex items-center space-x-3 flex-grow min-w-0">
                      <div className="p-2 rounded-full bg-warning-bg flex-shrink-0">
                        <AlertTriangle className="w-4 h-4 text-warning" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-medium text-primary truncate">Low stock alert</p>
                        <p className="text-xs text-muted">1 hour ago</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-warning bg-warning-bg px-2.5 py-1 rounded-full flex-shrink-0 ml-3">3 items</span>
                  </div>

                  <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
                    <div className="flex items-center space-x-3 flex-grow min-w-0">
                      <div className="p-2 rounded-full bg-success-bg flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-success" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-medium text-primary truncate">Payment received</p>
                        <p className="text-xs text-muted">2 hours ago</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-success bg-success-bg px-2.5 py-1 rounded-full flex-shrink-0 ml-3">₹1,200</span>
                  </div>

                  <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
                    <div className="flex items-center space-x-3 flex-grow min-w-0">
                      <div className="p-2 rounded-full bg-error-bg flex-shrink-0">
                        <XCircle className="w-4 h-4 text-error" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-medium text-primary truncate">Order cancelled</p>
                        <p className="text-xs text-muted">3 hours ago</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-error bg-error-bg px-2.5 py-1 rounded-full flex-shrink-0 ml-3">₹280</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions (Span 1 column) */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-custom rounded-xl shadow-custom h-full">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-primary mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-primary/10 hover:border-primary hover:shadow-custom transition-all">
                    <Plus className="w-5 h-5 text-primary" />
                    <span className="text-xs font-medium text-primary">Add Product</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-success/10 hover:border-success hover:shadow-custom transition-all">
                    <RefreshCw className="w-5 h-5 text-success" />
                    <span className="text-xs font-medium text-primary">Update Stock</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-warning/10 hover:border-warning hover:shadow-custom transition-all">
                    <ShoppingCart className="w-5 h-5 text-warning" />
                    <span className="text-xs font-medium text-primary">New Order</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-error/10 hover:border-error hover:shadow-custom transition-all">
                    <BarChart3 className="w-5 h-5 text-error" />
                    <span className="text-xs font-medium text-primary">View Reports</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Section 3: Insights / Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stock Summary */}
          <Card className="bg-card border-custom rounded-xl shadow-custom">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-primary mb-4">Stock Summary</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-success-bg rounded-lg border border-success/20">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <div>
                      <p className="text-sm font-medium text-primary">In Stock</p>
                      <p className="text-xs text-muted">Ready to sell</p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-success">42</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-warning-bg rounded-lg border border-warning/20">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="w-5 h-5 text-warning" />
                    <div>
                      <p className="text-sm font-medium text-primary">Low Stock</p>
                      <p className="text-xs text-muted">Reorder soon</p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-warning">6</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-error-bg rounded-lg border border-error/20">
                  <div className="flex items-center space-x-3">
                    <XCircle className="w-5 h-5 text-error" />
                    <div>
                      <p className="text-sm font-medium text-primary">Out of Stock</p>
                      <p className="text-xs text-muted">Order immediately</p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-error">0</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Selling Products */}
          <Card className="bg-card border-custom rounded-xl shadow-custom">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-primary mb-4">Top Selling Products</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
                  <div>
                    <p className="text-sm font-medium text-primary">Basmati Rice Premium</p>
                    <p className="text-xs text-muted">25 units sold</p>
                  </div>
                  <span className="text-sm font-semibold text-success">₹3,000</span>
                </div>
                
                <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
                  <div>
                    <p className="text-sm font-medium text-primary">Refined Sunflower Oil</p>
                    <p className="text-xs text-muted">18 units sold</p>
                  </div>
                  <span className="text-sm font-semibold text-success">₹2,610</span>
                </div>
                
                <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
                  <div>
                    <p className="text-sm font-medium text-primary">Fresh Milk</p>
                    <p className="text-xs text-muted">32 units sold</p>
                  </div>
                  <span className="text-sm font-semibold text-success">₹1,792</span>
                </div>
                
                <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
                  <div>
                    <p className="text-sm font-medium text-primary">Lifebuoy Soap</p>
                    <p className="text-xs text-muted">15 units sold</p>
                  </div>
                  <span className="text-sm font-semibold text-success">₹525</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
