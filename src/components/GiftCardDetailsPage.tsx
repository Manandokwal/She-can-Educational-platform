import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, Gift, CreditCard, Wallet, Check, AlertCircle,
  Calendar, DollarSign, Tag, Star
} from 'lucide-react';
import { Separator } from './ui/separator';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';

interface GiftCardDetailsPageProps {
  giftCardId: string;
  onBack: () => void;
}

export function GiftCardDetailsPage({ giftCardId, onBack }: GiftCardDetailsPageProps) {
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);
  const [useWallet, setUseWallet] = useState(true);
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponCode, setCouponCode] = useState('');

  // Mock gift card data
  const giftCard = {
    id: giftCardId,
    name: 'Amazon Gift Card',
    brand: 'Amazon',
    value: 1000,
    price: 950,
    discount: 5,
    imageUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800',
    description: 'Enjoy shopping on Amazon with this digital gift card. Can be redeemed for millions of items across all categories.',
    type: 'Digital',
    deliveryTime: 'Instant',
    validityPeriod: '1 Year',
    features: [
      'Instant Email Delivery',
      'No Expiry Date',
      'Use on Any Product',
      'Add to Amazon Pay Balance',
      'No Transaction Fee',
      'Can be Combined',
    ],
    howToRedeem: [
      'Visit amazon.in and sign in to your account',
      'Add items to your cart',
      'Proceed to checkout',
      'Enter your gift card code in the payment section',
      'Apply the balance to your order',
      'Complete your purchase',
    ],
    termsAndConditions: [
      'Valid only on Amazon.in',
      'Cannot be exchanged for cash',
      'Lost or stolen cards cannot be replaced',
      'Check balance anytime on Amazon',
      'Not valid for Amazon Pay balance top-up in some cases',
      'Subject to Amazon terms and conditions',
    ],
  };

  // Mock wallet balance
  const walletBalance = 850;

  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      setAppliedCoupon(couponCode.trim());
      setCouponCode('');
    }
  };

  const calculateTotal = () => {
    let total = giftCard.price;
    if (appliedCoupon === 'SAVE10') {
      total = total * 0.9;
    }
    return total;
  };

  const handlePurchase = () => {
    setShowPurchaseDialog(true);
  };

  const handleConfirmPurchase = () => {
    console.log('Purchase confirmed', {
      giftCard: giftCard.id,
      useWallet,
      appliedCoupon,
      total: calculateTotal(),
    });
    setShowPurchaseDialog(false);
  };

  const total = calculateTotal();
  const canAffordWithWallet = useWallet && walletBalance >= total;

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
            <h3>Gift Card Details</h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {/* User Owns This Gift Card Banner */}
        {giftCard.userOwns && (
          <div className="bg-green-50 border-2 border-green-200 p-4 mx-4 mt-4 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-green-900">You own this gift card!</p>
                <p className="text-sm text-green-700">
                  Purchased on {new Date(giftCard.userPurchaseDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="p-3 bg-white border border-green-200 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Your Gift Card Code</p>
              <p className="tracking-wider">{giftCard.userCardCode}</p>
            </div>
          </div>
        )}

        {/* Gift Card Image */}
        <div className="aspect-video bg-gradient-to-br from-orange-100 via-white to-teal-100 p-8">
          <div className="h-full flex items-center justify-center">
            <div className="w-full max-w-sm aspect-[1.6/1] bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-2xl p-6 text-white">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <Gift className="w-10 h-10 mb-2" />
                  <h3 className="text-white mb-1">{giftCard.brand}</h3>
                  <p className="text-sm text-white/80">Gift Card</p>
                </div>
                <div>
                  <p className="text-xs text-white/60 mb-1">Card Value</p>
                  <h2 className="text-white">₹{giftCard.value}</h2>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Card Header */}
          <div>
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="text-sm text-teal-600 mb-1">{giftCard.brand}</p>
                <h2>{giftCard.name}</h2>
              </div>
              {giftCard.discount > 0 && (
                <Badge className="bg-green-100 text-green-700">
                  {giftCard.discount}% OFF
                </Badge>
              )}
            </div>

            <div className="flex items-baseline gap-2 mt-3">
              <h3 className="text-orange-600">₹{giftCard.price}</h3>
              {giftCard.discount > 0 && (
                <span className="text-sm text-muted-foreground line-through">
                  ₹{giftCard.value}
                </span>
              )}
              <Badge variant="secondary" className="ml-2">
                Card Value: ₹{giftCard.value}
              </Badge>
            </div>
          </div>

          <Separator />

          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-3 bg-blue-50 border-blue-200">
              <div className="flex items-center gap-2 mb-1">
                <CreditCard className="w-4 h-4 text-blue-600" />
                <p className="text-xs text-muted-foreground">Type</p>
              </div>
              <p className="text-sm text-blue-700">{giftCard.type}</p>
            </Card>

            <Card className="p-3 bg-green-50 border-green-200">
              <div className="flex items-center gap-2 mb-1">
                <Gift className="w-4 h-4 text-green-600" />
                <p className="text-xs text-muted-foreground">Delivery</p>
              </div>
              <p className="text-sm text-green-700">{giftCard.deliveryTime}</p>
            </Card>

            <Card className="p-3 bg-purple-50 border-purple-200">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-purple-600" />
                <p className="text-xs text-muted-foreground">Validity</p>
              </div>
              <p className="text-sm text-purple-700">{giftCard.validityPeriod}</p>
            </Card>

            <Card className="p-3 bg-yellow-50 border-yellow-200">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4 text-yellow-600" />
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
              <p className="text-sm text-yellow-700">4.8/5</p>
            </Card>
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h3 className="mb-2">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {giftCard.description}
            </p>
          </div>

          <Separator />

          {/* Features */}
          <div>
            <h3 className="mb-3">Features</h3>
            <div className="space-y-2">
              {giftCard.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg"
                >
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* How to Redeem */}
          <div>
            <h3 className="mb-3">How to Redeem</h3>
            <div className="space-y-2">
              {giftCard.howToRedeem.map((step, index) => (
                <div key={index} className="flex gap-3">
                  <div className="w-6 h-6 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center flex-shrink-0 text-sm">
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
              {giftCard.termsAndConditions.map((term, index) => (
                <div key={index} className="flex gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">{term}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Wallet Balance Info */}
          <Card className="p-4 bg-gradient-to-br from-teal-50 to-blue-50 border-teal-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Your Wallet Balance</p>
                <p className="text-orange-600">₹{walletBalance}</p>
              </div>
              {walletBalance >= giftCard.price && (
                <Badge className="bg-green-100 text-green-700">
                  <Check className="w-3 h-3 mr-1" />
                  Sufficient
                </Badge>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        {giftCard.userOwns ? (
          <div className="text-center">
            <Button className="w-full" disabled>
              <Check className="w-4 h-4 mr-2" />
              Already Purchased
            </Button>
            <p className="text-xs text-muted-foreground mt-2">
              Check your order history for details
            </p>
          </div>
        ) : (
          <Button
            className="w-full bg-orange-600 hover:bg-orange-700 text-white"
            onClick={handlePurchase}
          >
            <Gift className="w-4 h-4 mr-2" />
            Purchase Gift Card
          </Button>
        )}
      </div>

      {/* Purchase Dialog */}
      <Dialog open={showPurchaseDialog} onOpenChange={setShowPurchaseDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Purchase Gift Card</DialogTitle>
            <DialogDescription>
              Review your order and payment method
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Order Summary */}
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Gift className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm">{giftCard.name}</p>
                  <p className="text-xs text-muted-foreground">Value: ₹{giftCard.value}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Price</span>
                  <span>₹{giftCard.price}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-green-600">
                    <span>Coupon Discount</span>
                    <span>-₹{giftCard.price - total}</span>
                  </div>
                )}
                <Separator />
                <div className="flex items-center justify-between">
                  <span>Total</span>
                  <span className="text-orange-600">₹{total}</span>
                </div>
              </div>
            </div>

            {/* Coupon Code */}
            <div>
              <Label className="mb-2 block">Have a Coupon?</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  disabled={!!appliedCoupon}
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleApplyCoupon}
                  disabled={!!appliedCoupon || !couponCode.trim()}
                >
                  <Tag className="w-4 h-4" />
                </Button>
              </div>
              {appliedCoupon && (
                <div className="flex items-center gap-2 mt-2 text-sm text-green-600">
                  <Check className="w-4 h-4" />
                  <span>Coupon "{appliedCoupon}" applied!</span>
                  <button
                    onClick={() => setAppliedCoupon('')}
                    className="ml-auto text-xs underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div>
              <Label className="mb-3 block">Payment Method</Label>
              <div className="space-y-2">
                <button
                  onClick={() => setUseWallet(true)}
                  className={`w-full p-3 rounded-lg border-2 transition-all ${
                    useWallet
                      ? 'border-teal-600 bg-teal-50'
                      : 'border-border bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-teal-600" />
                    <div className="flex-1 text-left">
                      <p className="text-sm">Wallet Balance</p>
                      <p className="text-xs text-muted-foreground">
                        Available: ₹{walletBalance}
                      </p>
                    </div>
                    {useWallet && <Check className="w-5 h-5 text-teal-600" />}
                  </div>
                </button>

                <button
                  onClick={() => setUseWallet(false)}
                  className={`w-full p-3 rounded-lg border-2 transition-all ${
                    !useWallet
                      ? 'border-orange-600 bg-orange-50'
                      : 'border-border bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-orange-600" />
                    <div className="flex-1 text-left">
                      <p className="text-sm">Card / UPI / Net Banking</p>
                      <p className="text-xs text-muted-foreground">
                        Pay with other methods
                      </p>
                    </div>
                    {!useWallet && <Check className="w-5 h-5 text-orange-600" />}
                  </div>
                </button>
              </div>
            </div>

            {useWallet && !canAffordWithWallet && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-red-600">
                  Insufficient wallet balance. Please add ₹{total - walletBalance} or use another payment method.
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="flex-col sm:flex-col gap-2">
            <Button
              className="w-full bg-orange-600 hover:bg-orange-700 text-white"
              onClick={handleConfirmPurchase}
              disabled={useWallet && !canAffordWithWallet}
            >
              Confirm Purchase - ₹{total}
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowPurchaseDialog(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
