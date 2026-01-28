'use client';

import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, Clock, CheckCircle, XCircle } from 'lucide-react';

const mockOrders = [
  {
    id: 'ORD-001',
    customer: 'Rahul Sharma',
    items: 5,
    total: 450,
    status: 'pending',
    time: '2 mins ago'
  },
  {
    id: 'ORD-002',
    customer: 'Priya Patel',
    items: 3,
    total: 280,
    status: 'completed',
    time: '15 mins ago'
  },
  {
    id: 'ORD-003',
    customer: 'Amit Kumar',
    items: 8,
    total: 890,
    status: 'pending',
    time: '1 hour ago'
  }
];

export default function OrdersPage() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-warning" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-error" />;
      default:
        return null;
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-warning-bg';
      case 'completed':
        return 'bg-success-bg';
      case 'cancelled':
        return 'bg-error-bg';
      default:
        return 'bg-muted';
    }
  };

  return (
    <AppLayout>
      <div className="p-4 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-primary">Orders</h2>
          <p className="text-sm text-secondary mt-1">Track customer orders</p>
        </div>

        <div className="space-y-4">
          {mockOrders.map((order) => (
            <Card 
              key={order.id} 
              className="bg-card border-custom rounded-xl shadow-custom hover:shadow-custom-hover transition-all duration-300"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className={`p-2 rounded-full ${getStatusBg(order.status)}`}>
                        {getStatusIcon(order.status)}
                      </div>
                      <h3 className="font-semibold text-primary">{order.id}</h3>
                    </div>
                    
                    <p className="text-sm text-secondary mb-3">
                      {order.customer} • {order.items} items
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">
                        ₹{order.total}
                      </span>
                      <span className="text-xs text-muted bg-muted px-2 py-1 rounded-full">
                        {order.time}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
            <ShoppingCart className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-secondary font-medium">Orders placeholder</p>
          <p className="text-sm text-muted mt-1">Full order management coming soon</p>
        </div>
      </div>
    </AppLayout>
  );
}
