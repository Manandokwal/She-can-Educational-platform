import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { 
  ArrowLeft, Tag, Copy, Check, Calendar, AlertCircle, 
  TrendingUp, Gift, Package, ShoppingCart
} from 'lucide-react';
import { Separator } from './ui/separator';

interface CouponDetailsPageProps {
  couponId: string;
  onBack: () => void;
}

export function CouponDetailsPage({ couponId, onBack }: CouponDetailsPageProps) {
  const [copied, setCopied] = useState(false);

  // Mock coupon data
  const coupon = {
    id: couponId,
    code: 'WINNER50',
    title: '50% Off Voucher',
    description: 'Get 50% off on your next purchase. Valid on all products above ₹999.',
    discount: 50,
    discountType: 'percentage', // or 'fixed'
    minPurchase: 999,
    maxDiscount: 500,
    validUntil: '2025-11-30',
    usageLimit: 1,
    usedCount: 0,
    category: 'General',
    applicable: ['Electronics', 'Gaming', 'Accessories'],
    userOwns: couponId === 'coup-1', // Mock: user owns this coupon
    userEarnedDate: '2025-10-14',
    termsAndConditions: [
      'Valid only once per user',
      'Cannot be combined with other offers',
      'Minimum purchase of ₹999 required',
      'Maximum discount capped at ₹500',
      'Valid on select categories only',
      'Coupon expires on Nov 30, 2025',
    ],
    howToUse: [
      'Add items to your cart worth ₹999 or more',
      'Proceed to checkout',
      'Enter the coupon code in the "Apply Coupon" field',
      'Click "Apply" to see the discount',
      'Complete your purchase',
    ],
  };

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText(coupon.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isExpired = new Date(coupon.validUntil) < new Date();
  const isUsedUp = coupon.usedCount >= coupon.usageLimit;
  const canUse = !isExpired && !isUsedUp;

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-border">
        <div className="p-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h3>Coupon Details</h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* User Owns This Coupon Banner */}
        {coupon.userOwns && (
          <div className="bg-green-50 border-2 border-green-200 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-green-900">You own this coupon!</p>
                <p className="text-sm text-green-700">
                  Earned on {new Date(coupon.userEarnedDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Coupon Card */}
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-orange-500 to-teal-500" />
          <div className="p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-teal-100 rounded-full flex items-center justify-center">
                <Tag className="w-7 h-7 text-orange-600" />
              </div>
              <div className="flex-1">
                <h2 className="mb-1">{coupon.title}</h2>
                <Badge className="bg-teal-100 text-teal-700">
                  {coupon.category}
                </Badge>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground mb-1">Coupon Code</p>
                  <p className="text-xl tracking-wider">{coupon.code}</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopyCoupon}
                  className="gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Valid until:</span>
                <span>{new Date(coupon.validUntil).toLocaleDateString()}</span>
              </div>
              {canUse ? (
                <Badge className="bg-green-100 text-green-700">
                  <Check className="w-3 h-3 mr-1" />
                  Active
                </Badge>
              ) : (
                <Badge className="bg-red-100 text-red-700">
                  {isExpired ? 'Expired' : 'Used'}
                </Badge>
              )}
            </div>
          </div>
        </Card>

        {/* Discount Info */}
        <div>
          <h3 className="mb-3">Discount Details</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 bg-orange-50 border-orange-200">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                <p className="text-xs text-muted-foreground">Discount</p>
              </div>
              <p className="text-orange-600">
                {coupon.discountType === 'percentage' 
                  ? `${coupon.discount}% OFF` 
                  : `₹${coupon.discount} OFF`}
              </p>
            </Card>

            <Card className="p-4 bg-blue-50 border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <ShoppingCart className="w-5 h-5 text-blue-600" />
                <p className="text-xs text-muted-foreground">Min Purchase</p>
              </div>
              <p className="text-blue-700">₹{coupon.minPurchase}</p>
            </Card>

            {coupon.maxDiscount && (
              <Card className="p-4 bg-purple-50 border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-5 h-5 text-purple-600" />
                  <p className="text-xs text-muted-foreground">Max Discount</p>
                </div>
                <p className="text-purple-700">₹{coupon.maxDiscount}</p>
              </Card>
            )}

            <Card className="p-4 bg-green-50 border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-5 h-5 text-green-600" />
                <p className="text-xs text-muted-foreground">Usage Limit</p>
              </div>
              <p className="text-green-700">
                {coupon.usedCount} / {coupon.usageLimit}
              </p>
            </Card>
          </div>
        </div>

        <Separator />

        {/* Description */}
        <div>
          <h3 className="mb-2">About This Coupon</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {coupon.description}
          </p>
        </div>

        <Separator />

        {/* Applicable Categories */}
        <div>
          <h3 className="mb-3">Applicable Categories</h3>
          <div className="flex flex-wrap gap-2">
            {coupon.applicable.map((category, index) => (
              <Badge key={index} variant="secondary" className="gap-1">
                <Check className="w-3 h-3" />
                {category}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* How to Use */}
        <div>
          <h3 className="mb-3">How to Use</h3>
          <div className="space-y-2">
            {coupon.howToUse.map((step, index) => (
              <div key={index} className="flex gap-3">
                <div className="w-6 h-6 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center flex-shrink-0 text-sm">
                  {index + 1}
                </div>
                <p className="text-sm text-muted-foreground flex-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Terms and Conditions */}
        <div>
          <h3 className="mb-3">Terms & Conditions</h3>
          <div className="space-y-2">
            {coupon.termsAndConditions.map((term, index) => (
              <div key={index} className="flex gap-2">
                <AlertCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">{term}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        {canUse ? (
          <Button
            className="w-full bg-orange-600 hover:bg-orange-700 text-white"
            onClick={() => {
              // Navigate to shopping or apply coupon
              console.log('Apply coupon:', coupon.code);
            }}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Shop Now with Coupon
          </Button>
        ) : (
          <Button className="w-full" disabled>
            {isExpired ? 'Coupon Expired' : 'Coupon Already Used'}
          </Button>
        )}
      </div>
    </div>
  );
}
