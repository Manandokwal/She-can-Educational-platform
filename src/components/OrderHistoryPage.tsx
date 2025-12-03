import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Package, Gift, Tag, Shield, Ticket, Calendar, Clock, 
  CheckCircle, XCircle, Truck, ChevronRight, Filter
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface OrderHistoryPageProps {
  onOrderClick?: (orderId: string, type: string) => void;
}

export function OrderHistoryPage({ onOrderClick }: OrderHistoryPageProps) {
  const [filterBy, setFilterBy] = useState('all');

  // Mock order data
  const orders = {
    products: [
      {
        id: 'order-1',
        productName: 'Gaming Headset Pro X',
        brand: 'TechAudio',
        imageUrl: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=800',
        price: 1349,
        originalPrice: 1499,
        quantity: 1,
        orderDate: '2025-10-12',
        status: 'delivered',
        deliveryDate: '2025-10-15',
        paymentMethod: 'Wallet',
      },
      {
        id: 'order-2',
        productName: 'Wireless Gaming Mouse',
        brand: 'GameTech',
        imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800',
        price: 899,
        originalPrice: 1499,
        quantity: 1,
        orderDate: '2025-10-08',
        status: 'shipped',
        estimatedDelivery: '2025-10-18',
        paymentMethod: 'UPI',
      },
      {
        id: 'order-3',
        productName: 'Mechanical Keyboard RGB',
        brand: 'KeyMaster',
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
        price: 2499,
        originalPrice: 3999,
        quantity: 1,
        orderDate: '2025-09-25',
        status: 'delivered',
        deliveryDate: '2025-09-28',
        paymentMethod: 'Card',
      },
    ],
    giftCards: [
      {
        id: 'gc-1',
        name: 'Amazon Gift Card',
        brand: 'Amazon',
        value: 1000,
        price: 950,
        code: 'AMZN-XXXX-XXXX-1234',
        purchaseDate: '2025-10-10',
        status: 'active',
        expiryDate: '2026-10-10',
        paymentMethod: 'Wallet',
      },
      {
        id: 'gc-2',
        name: 'Flipkart Gift Card',
        brand: 'Flipkart',
        value: 500,
        price: 500,
        code: 'FLIP-XXXX-XXXX-5678',
        purchaseDate: '2025-09-15',
        status: 'redeemed',
        redeemedDate: '2025-09-20',
        paymentMethod: 'UPI',
      },
    ],
    coupons: [
      {
        id: 'coup-1',
        code: 'WINNER50',
        title: '50% Off Voucher',
        discount: 50,
        type: 'percentage',
        earnedDate: '2025-10-14',
        status: 'active',
        validUntil: '2025-11-30',
        usedOn: null,
      },
      {
        id: 'coup-2',
        code: 'SAVE10',
        title: '10% Off',
        discount: 10,
        type: 'percentage',
        earnedDate: '2025-10-05',
        status: 'used',
        usedOn: '2025-10-12',
        usedFor: 'Gaming Headset Pro X',
      },
      {
        id: 'coup-3',
        code: 'FLAT50',
        title: '₹50 Off',
        discount: 50,
        type: 'fixed',
        earnedDate: '2025-09-28',
        status: 'expired',
        validUntil: '2025-10-10',
      },
    ],
    badges: [
      {
        id: 'badge-1',
        name: 'Champion Badge',
        rarity: 'Legendary',
        acquiredDate: '2025-10-01',
        method: 'purchased',
        price: 500,
        paymentMethod: 'Wallet',
      },
      {
        id: 'badge-2',
        name: 'Elite Player',
        rarity: 'Epic',
        acquiredDate: '2025-09-20',
        method: 'earned',
        contest: 'Brain Bender Bonanza',
      },
      {
        id: 'badge-3',
        name: 'Speed Runner',
        rarity: 'Rare',
        acquiredDate: '2025-09-10',
        method: 'earned',
        contest: 'Speed Math Sprint',
      },
    ],
    tickets: [
      {
        id: 'ticket-1',
        amount: 150,
        type: 'earned',
        source: 'Contest Prize - Brain Bender',
        date: '2025-10-13',
      },
      {
        id: 'ticket-2',
        amount: -10,
        type: 'spent',
        source: 'Contest Entry - Gaming Gauntlet',
        date: '2025-10-12',
      },
      {
        id: 'ticket-3',
        amount: 50,
        type: 'earned',
        source: 'Weekly Bonus',
        date: '2025-10-08',
      },
      {
        id: 'ticket-4',
        amount: 100,
        type: 'purchased',
        source: 'Ticket Purchase',
        date: '2025-10-05',
        paymentMethod: 'UPI',
        price: 80,
      },
    ],
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      delivered: 'bg-green-100 text-green-700',
      shipped: 'bg-blue-100 text-blue-700',
      processing: 'bg-yellow-100 text-yellow-700',
      cancelled: 'bg-red-100 text-red-700',
      active: 'bg-green-100 text-green-700',
      redeemed: 'bg-gray-100 text-gray-700',
      used: 'bg-gray-100 text-gray-700',
      expired: 'bg-red-100 text-red-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'shipped':
        return <Truck className="w-4 h-4 text-blue-600" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-600" />;
    }
  };

  const getRarityColor = (rarity: string) => {
    const colors: Record<string, string> = {
      Common: 'border-gray-300 bg-gray-50',
      Rare: 'border-blue-300 bg-blue-50',
      Epic: 'border-purple-300 bg-purple-50',
      Legendary: 'border-yellow-300 bg-yellow-50',
    };
    return colors[rarity] || colors.Common;
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-border">
        <div className="p-4">
          <h2>Order History</h2>
          <p className="text-sm text-muted-foreground mt-1">
            View all your purchases and redemptions
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="products" className="w-full">
        <div className="sticky top-[73px] z-10 bg-white border-b border-border">
          <TabsList className="w-full grid grid-cols-5 h-auto p-1">
            <TabsTrigger value="products" className="flex-col gap-1 py-2">
              <Package className="w-4 h-4" />
              <span className="text-xs">Products</span>
            </TabsTrigger>
            <TabsTrigger value="giftcards" className="flex-col gap-1 py-2">
              <Gift className="w-4 h-4" />
              <span className="text-xs">Gift Cards</span>
            </TabsTrigger>
            <TabsTrigger value="coupons" className="flex-col gap-1 py-2">
              <Tag className="w-4 h-4" />
              <span className="text-xs">Coupons</span>
            </TabsTrigger>
            <TabsTrigger value="badges" className="flex-col gap-1 py-2">
              <Shield className="w-4 h-4" />
              <span className="text-xs">Badges</span>
            </TabsTrigger>
            <TabsTrigger value="tickets" className="flex-col gap-1 py-2">
              <Ticket className="w-4 h-4" />
              <span className="text-xs">Tickets</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Products Tab */}
        <TabsContent value="products" className="p-4 space-y-3">
          {orders.products.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No product orders yet</p>
            </div>
          ) : (
            orders.products.map((order) => (
              <Card
                key={order.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onOrderClick?.(order.id, 'product')}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status)}
                      <Badge className={getStatusColor(order.status)}>
                        {order.status}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Order Date</p>
                      <p className="text-sm">
                        {new Date(order.orderDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={order.imageUrl}
                        alt={order.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-teal-600 mb-1">{order.brand}</p>
                      <p className="mb-2 line-clamp-2">{order.productName}</p>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-orange-600">₹{order.price}</p>
                        {order.originalPrice > order.price && (
                          <span className="text-xs text-muted-foreground line-through">
                            ₹{order.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <Separator className="my-3" />

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      {order.status === 'delivered' ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>
                            Delivered on{' '}
                            {new Date(order.deliveryDate!).toLocaleDateString()}
                          </span>
                        </>
                      ) : order.status === 'shipped' ? (
                        <>
                          <Truck className="w-4 h-4" />
                          <span>
                            Arriving by{' '}
                            {new Date(order.estimatedDelivery!).toLocaleDateString()}
                          </span>
                        </>
                      ) : null}
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </Card>
            ))
          )}
        </TabsContent>

        {/* Gift Cards Tab */}
        <TabsContent value="giftcards" className="p-4 space-y-3">
          {orders.giftCards.length === 0 ? (
            <div className="text-center py-12">
              <Gift className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No gift cards purchased</p>
            </div>
          ) : (
            orders.giftCards.map((card) => (
              <Card
                key={card.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onOrderClick?.(card.id, 'giftcard')}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <Badge className={getStatusColor(card.status)}>
                      {card.status}
                    </Badge>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Purchase Date</p>
                      <p className="text-sm">
                        {new Date(card.purchaseDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="mb-3">
                    <h4 className="mb-1">{card.name}</h4>
                    <p className="text-sm text-muted-foreground">{card.brand}</p>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Card Value</span>
                      <span className="text-orange-600">₹{card.value}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Card Code</span>
                      <span className="text-sm tracking-wider">{card.code}</span>
                    </div>
                  </div>

                  {card.status === 'active' && (
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-green-600">
                        <Calendar className="w-4 h-4" />
                        <span>
                          Valid until {new Date(card.expiryDate!).toLocaleDateString()}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}

                  {card.status === 'redeemed' && (
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>
                          Redeemed on{' '}
                          {new Date(card.redeemedDate!).toLocaleDateString()}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              </Card>
            ))
          )}
        </TabsContent>

        {/* Coupons Tab */}
        <TabsContent value="coupons" className="p-4 space-y-3">
          {orders.coupons.length === 0 ? (
            <div className="text-center py-12">
              <Tag className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No coupons earned</p>
            </div>
          ) : (
            orders.coupons.map((coupon) => (
              <Card
                key={coupon.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onOrderClick?.(coupon.id, 'coupon')}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <Badge className={getStatusColor(coupon.status)}>
                      {coupon.status}
                    </Badge>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Earned Date</p>
                      <p className="text-sm">
                        {new Date(coupon.earnedDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="mb-3">
                    <h4 className="mb-1">{coupon.title}</h4>
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-orange-600" />
                      <span className="tracking-wider text-sm">{coupon.code}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg mb-3">
                    <p className="text-sm text-orange-700">
                      Save{' '}
                      {coupon.type === 'percentage'
                        ? `${coupon.discount}%`
                        : `₹${coupon.discount}`}
                    </p>
                  </div>

                  {coupon.status === 'active' && coupon.validUntil && (
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-green-600">
                        <Calendar className="w-4 h-4" />
                        <span>
                          Valid until {new Date(coupon.validUntil).toLocaleDateString()}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}

                  {coupon.status === 'used' && (
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Used on {new Date(coupon.usedOn!).toLocaleDateString()}</span>
                      </div>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}

                  {coupon.status === 'expired' && coupon.validUntil && (
                    <div className="flex items-center justify-between text-sm text-red-600">
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4" />
                        <span>
                          Expired on {new Date(coupon.validUntil).toLocaleDateString()}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              </Card>
            ))
          )}
        </TabsContent>

        {/* Badges Tab */}
        <TabsContent value="badges" className="p-4 space-y-3">
          {orders.badges.length === 0 ? (
            <div className="text-center py-12">
              <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No badges acquired</p>
            </div>
          ) : (
            orders.badges.map((badge) => (
              <Card
                key={badge.id}
                className={`overflow-hidden cursor-pointer hover:shadow-lg transition-shadow border-2 ${getRarityColor(
                  badge.rarity
                )}`}
                onClick={() => onOrderClick?.(badge.id, 'badge')}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-orange-600" />
                      <Badge variant="secondary">{badge.rarity}</Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Acquired</p>
                      <p className="text-sm">
                        {new Date(badge.acquiredDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <h4 className="mb-3">{badge.name}</h4>

                  <div className="flex items-center justify-between">
                    {badge.method === 'purchased' ? (
                      <div className="flex items-center gap-2 text-sm">
                        <Package className="w-4 h-4 text-orange-600" />
                        <span className="text-muted-foreground">Purchased for</span>
                        <span className="text-orange-600">₹{badge.price}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-muted-foreground">
                          Earned from {badge.contest}
                        </span>
                      </div>
                    )}
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </Card>
            ))
          )}
        </TabsContent>

        {/* Tickets Tab */}
        <TabsContent value="tickets" className="p-4 space-y-3">
          {orders.tickets.length === 0 ? (
            <div className="text-center py-12">
              <Ticket className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No ticket transactions</p>
            </div>
          ) : (
            orders.tickets.map((ticket) => (
              <Card key={ticket.id} className="overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          ticket.amount > 0
                            ? 'bg-green-100'
                            : 'bg-orange-100'
                        }`}
                      >
                        <Ticket
                          className={`w-5 h-5 ${
                            ticket.amount > 0
                              ? 'text-green-600'
                              : 'text-orange-600'
                          }`}
                        />
                      </div>
                      <div>
                        <p className="text-sm mb-1">{ticket.source}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(ticket.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`${
                          ticket.amount > 0
                            ? 'text-green-600'
                            : 'text-orange-600'
                        }`}
                      >
                        {ticket.amount > 0 ? '+' : ''}
                        {ticket.amount} tickets
                      </p>
                      {ticket.type === 'purchased' && ticket.price && (
                        <p className="text-xs text-muted-foreground">
                          for ₹{ticket.price}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
