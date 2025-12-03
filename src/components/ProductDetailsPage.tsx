import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  ArrowLeft,
  Package,
  Star,
  Truck,
  Shield,
  Wallet,
  CreditCard,
  Check,
  AlertCircle,
  Gift,
  Tag,
  Users,
  ShoppingCart,
} from "lucide-react";
import { Separator } from "./ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";

interface ProductDetailsPageProps {
  productId: string;
  onBack: () => void;
  onBrandClick?: (companyId: string) => void;
}

export function ProductDetailsPage({
  productId,
  onBack,
  onBrandClick,
}: ProductDetailsPageProps) {
  const [showPurchaseDialog, setShowPurchaseDialog] =
    useState(false);
  const [useWallet, setUseWallet] = useState(true);
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponCode, setCouponCode] = useState("");

  // Mock product database
  const productDatabase: Record<string, any> = {
    "prod-1": {
      id: "prod-1",
      name: "Gaming Headset Pro X",
      brand: "TechAudio",
      price: 1499,
      originalPrice: 2499,
      discount: 40,
      rating: 4.5,
      reviews: 328,
      inStock: true,
      stockCount: 15,
      imageUrl:
        "https://images.unsplash.com/photo-1599669454699-248893623440?w=800",
      description:
        "Experience premium audio quality with the Gaming Headset Pro X. Features 7.1 surround sound, noise cancellation, and ultra-comfortable ear cushions for extended gaming sessions.",
      features: [
        "7.1 Surround Sound",
        "Active Noise Cancellation",
        "Wireless & Wired Modes",
        "30-hour Battery Life",
        "RGB Lighting",
        "Detachable Microphone",
      ],
      specifications: {
        "Driver Size": "50mm",
        "Frequency Response": "20Hz - 20kHz",
        Impedance: "32 Ohm",
        Connectivity: "Bluetooth 5.0, USB-C, 3.5mm",
        Weight: "285g",
        Warranty: "1 Year",
      },
      deliveryTime: "3-5 business days",
      freeDelivery: true,
    },
    "prod-2": {
      id: "prod-2",
      name: "Wireless Gaming Mouse",
      brand: "GameTech",
      price: 899,
      originalPrice: 1499,
      discount: 40,
      rating: 4.7,
      reviews: 542,
      inStock: true,
      stockCount: 28,
      imageUrl:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800",
      description:
        "High-precision wireless gaming mouse with customizable RGB lighting and programmable buttons. Perfect for competitive gaming.",
      features: [
        "16,000 DPI Sensor",
        "11 Programmable Buttons",
        "Wireless 2.4GHz Connection",
        "70-hour Battery Life",
        "RGB Customization",
        "Ergonomic Design",
      ],
      specifications: {
        Sensor: "Optical 16,000 DPI",
        Buttons: "11 Programmable",
        Connectivity: "Wireless 2.4GHz, Wired USB",
        Battery: "Rechargeable Li-ion",
        Weight: "95g",
        Warranty: "2 Years",
      },
      deliveryTime: "2-4 business days",
      freeDelivery: true,
    },
    "prod-3": {
      id: "prod-3",
      name: "Mechanical Keyboard RGB",
      brand: "KeyMaster",
      price: 2499,
      originalPrice: 3999,
      discount: 38,
      rating: 4.6,
      reviews: 421,
      inStock: true,
      stockCount: 12,
      imageUrl:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800",
      description:
        "Premium mechanical keyboard with RGB backlighting and hot-swappable switches for the ultimate typing experience.",
      features: [
        "Hot-Swappable Switches",
        "Per-Key RGB Lighting",
        "Aluminum Frame",
        "N-Key Rollover",
        "Detachable USB-C Cable",
        "Custom Keycaps",
      ],
      specifications: {
        Switches: "Mechanical (Cherry MX Compatible)",
        Layout: "Full Size 104 Keys",
        Connectivity: "USB-C Wired",
        Material: "Aluminum Alloy",
        Weight: "1.2kg",
        Warranty: "1 Year",
      },
      deliveryTime: "3-5 business days",
      freeDelivery: true,
    },
    "prod-4": {
      id: "prod-4",
      name: "Premium Sports Bottle",
      brand: "FitGear",
      price: 399,
      originalPrice: 699,
      discount: 43,
      rating: 4.3,
      reviews: 156,
      inStock: true,
      stockCount: 50,
      imageUrl:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800",
      description:
        "Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. Perfect for workouts and daily use.",
      features: [
        "Double-Wall Insulation",
        "BPA-Free Materials",
        "Leak-Proof Design",
        "750ml Capacity",
        "Wide Mouth Opening",
        "Dishwasher Safe",
      ],
      specifications: {
        Capacity: "750ml",
        Material: "Stainless Steel 18/8",
        Insulation: "Vacuum Double-Wall",
        Dimensions: "27cm x 7.5cm",
        Weight: "320g",
        Warranty: "6 Months",
      },
      deliveryTime: "2-3 business days",
      freeDelivery: true,
    },
  };

  // Get product data or fallback to first product
  const product =
    productDatabase[productId] || productDatabase["prod-1"];

  // Mock wallet balance
  const walletBalance = 850;

  // Mock user purchase status - check if user already owns this product
  const userOwnsProduct = productId === "prod-owned-1"; // Mock: user owns this specific product

  // Mock proud owners
  const proudOwners = [
    { name: "Alex Chen", avatar: "AC", date: "2 days ago" },
    { name: "Sarah Miller", avatar: "SM", date: "5 days ago" },
    { name: "Mike Johnson", avatar: "MJ", date: "1 week ago" },
    { name: "Emma Davis", avatar: "ED", date: "2 weeks ago" },
    { name: "John Doe", avatar: "JD", date: "3 weeks ago" },
    { name: "Lisa Wang", avatar: "LW", date: "1 month ago" },
  ];

  // Mock available coupons
  const availableCoupons = [
    {
      code: "SAVE10",
      discount: 10,
      type: "percentage",
      description: "10% off on orders",
    },
    {
      code: "FLAT50",
      discount: 50,
      type: "fixed",
      description: "₹50 off",
    },
    {
      code: "WINNER50",
      discount: 50,
      type: "percentage",
      description: "50% off special",
    },
  ];

  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      setAppliedCoupon(couponCode.trim());
      setCouponCode("");
    }
  };

  const handleSelectCoupon = (code: string) => {
    setAppliedCoupon(code);
  };

  const calculateDiscount = () => {
    const coupon = availableCoupons.find(
      (c) => c.code === appliedCoupon,
    );
    if (!coupon) return 0;

    if (coupon.type === "percentage") {
      return (product.price * coupon.discount) / 100;
    }
    return coupon.discount;
  };

  const calculateTotal = () => {
    const discount = calculateDiscount();
    return product.price - discount;
  };

  const handlePurchase = () => {
    setShowPurchaseDialog(true);
  };

  const handleConfirmPurchase = () => {
    // Handle purchase logic here
    console.log("Purchase confirmed", {
      product: product.id,
      useWallet,
      appliedCoupon,
      total: calculateTotal(),
    });
    setShowPurchaseDialog(false);
    // Show success message or navigate to order confirmation
  };

  const total = calculateTotal();
  const canAffordWithWallet =
    useWallet && walletBalance >= total;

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
            <h3>Product Details</h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {/* Already Owned Banner */}
        {userOwnsProduct && (
          <div className="bg-green-50 border-2 border-green-200 p-4 mx-4 mt-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-green-900">
                  You own this product!
                </p>
                <p className="text-sm text-green-700">
                  Purchased on Oct 12, 2025
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Image Gallery */}
        <div className="aspect-square bg-gray-100">
          <ImageWithFallback
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4 space-y-4">
          {/* Product Header */}
          <div>
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <button
                  onClick={() => onBrandClick?.(product.companyId || 'company-1')}
                  className="text-sm text-teal-600 mb-1 hover:underline"
                >
                  {product.brand}
                </button>
                <h2>{product.name}</h2>
              </div>
              <Badge className="bg-green-100 text-green-700">
                {product.discount}% OFF
              </Badge>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <span className="text-sm">
                  {product.rating}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                {product.reviews} reviews
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <h3 className="text-orange-600">
                ₹{product.price}
              </h3>
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.originalPrice}
              </span>
            </div>
          </div>

          <Separator />

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            {product.inStock ? (
              <>
                <Check className="w-5 h-5 text-green-600" />
                <span className="text-sm text-green-600">
                  In Stock ({product.stockCount} units
                  available)
                </span>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-red-600" />
                <span className="text-sm text-red-600">
                  Out of Stock
                </span>
              </>
            )}
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h3 className="mb-2">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <Separator />

          {/* Features */}
          <div>
            <h3 className="mb-3">Key Features</h3>
            <div className="grid grid-cols-2 gap-2">
              {product.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
                >
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Specifications */}
          <div>
            <h3 className="mb-3">Specifications</h3>
            <div className="space-y-2">
              {Object.entries(product.specifications).map(
                ([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <span className="text-sm text-muted-foreground">
                      {key}
                    </span>
                    <span className="text-sm">{value}</span>
                  </div>
                ),
              )}
            </div>
          </div>

          <Separator />

          {/* Delivery Info */}
          <div>
            <h3 className="mb-3">Delivery & Returns</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Truck className="w-5 h-5 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm">
                    {product.freeDelivery
                      ? "Free Delivery"
                      : "Delivery Available"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {product.deliveryTime}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <Shield className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm">
                    7 Days Return Policy
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Return within 7 days of delivery
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Wallet Balance Info */}
          {/* <Card className="p-4 bg-gradient-to-br from-teal-50 to-blue-50 border-teal-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Your Wallet Balance
                </p>
                <p className="text-orange-600">
                  ₹{walletBalance}
                </p>
              </div>
              {walletBalance >= product.price && (
                <Badge className="bg-green-100 text-green-700">
                  <Check className="w-3 h-3 mr-1" />
                  Sufficient
                </Badge>
              )}
            </div>
          </Card> */}
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-12 left-0 right-0 p-4 bg-white border-t border-border">
        {userOwnsProduct ? (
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
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              disabled={!product.inStock}
            >
              <Package className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
            <Button
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
              onClick={handlePurchase}
              disabled={!product.inStock}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Buy Now
            </Button>
          </div>
        )}
      </div>

      {/* Purchase Dialog */}
      <Dialog
        open={showPurchaseDialog}
        onOpenChange={setShowPurchaseDialog}
      >
        <DialogContent className="max-w-sm max-h-[100vh] p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle>Complete Your Purchase</DialogTitle>
            <DialogDescription>
              Review your order and payment method
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-[calc(90vh-180px)] px-6">
            <div className="space-y-4 py-4">
              {/* Order Summary */}
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-16 h-16 bg-white rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {product.brand}
                    </p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                      Price
                    </span>
                    <span>₹{product.price}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex items-center justify-between text-green-600">
                      <span>Coupon Discount</span>
                      <span>
                        -₹{calculateDiscount().toFixed(0)}
                      </span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span>Total Amount</span>
                    <span className="text-orange-600">
                      ₹{total.toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Available Coupons */}
              <div>
                <Label className="mb-3 block">
                  Available Coupons
                </Label>
                <div className="space-y-2">
                  {availableCoupons.map((coupon) => (
                    <button
                      key={coupon.code}
                      onClick={() =>
                        handleSelectCoupon(coupon.code)
                      }
                      disabled={appliedCoupon === coupon.code}
                      className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                        appliedCoupon === coupon.code
                          ? "border-green-600 bg-green-50"
                          : "border-border hover:border-orange-300 hover:bg-orange-50"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4 text-orange-600" />
                          <span className="tracking-wider">
                            {coupon.code}
                          </span>
                        </div>
                        {appliedCoupon === coupon.code && (
                          <Check className="w-4 h-4 text-green-600" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {coupon.description}
                      </p>
                      <p className="text-sm text-orange-600 mt-1">
                        Save{" "}
                        {coupon.type === "percentage"
                          ? `${coupon.discount}%`
                          : `₹${coupon.discount}`}
                      </p>
                    </button>
                  ))}
                </div>
                {appliedCoupon && (
                  <button
                    onClick={() => setAppliedCoupon("")}
                    className="w-full mt-2 p-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    Remove Applied Coupon
                  </button>
                )}
              </div>

              {/* Manual Coupon Entry */}
              <div>
                <Label className="mb-2 block">
                  Or Enter Coupon Code
                </Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) =>
                      setCouponCode(
                        e.target.value.toUpperCase(),
                      )
                    }
                    disabled={!!appliedCoupon}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleApplyCoupon}
                    disabled={
                      !!appliedCoupon || !couponCode.trim()
                    }
                  >
                    Apply
                  </Button>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <Label className="mb-3 block">
                  Payment Method
                </Label>
                <div className="space-y-2">
                  <button
                    onClick={() => setUseWallet(true)}
                    className={`w-full p-3 rounded-lg border-2 transition-all ${
                      useWallet
                        ? "border-teal-600 bg-teal-50"
                        : "border-border bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Wallet className="w-5 h-5 text-teal-600" />
                      <div className="flex-1 text-left">
                        <p className="text-sm">
                          Wallet Balance
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Available: ₹{walletBalance}
                        </p>
                      </div>
                      {useWallet && (
                        <Check className="w-5 h-5 text-teal-600" />
                      )}
                    </div>
                  </button>

                  <button
                    onClick={() => setUseWallet(false)}
                    className={`w-full p-3 rounded-lg border-2 transition-all ${
                      !useWallet
                        ? "border-orange-600 bg-orange-50"
                        : "border-border bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-orange-600" />
                      <div className="flex-1 text-left">
                        <p className="text-sm">
                          Card / UPI / Net Banking
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Pay with other methods
                        </p>
                      </div>
                      {!useWallet && (
                        <Check className="w-5 h-5 text-orange-600" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              {/* Insufficient Balance Warning */}
              {useWallet && !canAffordWithWallet && (
                <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-red-600">
                    Insufficient wallet balance. Please add ₹
                    {(total - walletBalance).toFixed(0)} or use
                    another payment method.
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <DialogFooter className="flex-col sm:flex-col gap-2 p-6 pt-0">
            <div className="w-full p-3 bg-gray-50 rounded-lg mb-2">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-muted-foreground">
                  Total Amount:
                </span>
                <span className="text-orange-600">
                  ₹{total.toFixed(0)}
                </span>
              </div>
              {useWallet && canAffordWithWallet && (
                <div className="flex items-center gap-2 text-xs text-green-600">
                  <Check className="w-3 h-3" />
                  <span>Will be deducted from wallet</span>
                </div>
              )}
            </div>
            <Button
              className="w-full bg-orange-600 hover:bg-orange-700 text-white"
              onClick={handleConfirmPurchase}
              disabled={useWallet && !canAffordWithWallet}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Complete Payment - ₹{total.toFixed(0)}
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