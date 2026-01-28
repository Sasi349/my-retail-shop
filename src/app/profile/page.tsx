'use client';

import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Phone, Store, Calendar } from 'lucide-react';
import { mockUser } from '@/data/user';

export default function ProfilePage() {
  return (
    <AppLayout>
      <div className="p-4 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-primary">Profile</h2>
          <p className="text-sm text-secondary mt-1">Account information</p>
        </div>

        <Card className="bg-card border-custom rounded-xl shadow-custom">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 mb-6">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-primary/10 text-primary text-xl font-medium">
                  {mockUser.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-semibold text-primary">{mockUser.name}</h3>
                <Badge variant="secondary" className="mt-1 bg-primary/10 text-primary border-custom">
                  Store Owner
                </Badge>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                <Store className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-secondary">Shop Name</p>
                  <p className="font-medium text-primary">{mockUser.shopName}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                <Mail className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-secondary">Email</p>
                  <p className="font-medium text-primary">{mockUser.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                <Phone className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-secondary">Phone</p>
                  <p className="font-medium text-primary">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                <Calendar className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-secondary">Member Since</p>
                  <p className="font-medium text-primary">January 2024</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
            <User className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-secondary font-medium">Profile placeholder</p>
          <p className="text-sm text-muted mt-1">Settings and preferences coming soon</p>
        </div>
      </div>
    </AppLayout>
  );
}
