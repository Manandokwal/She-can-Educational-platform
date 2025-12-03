import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, Search, Star, SlidersHorizontal, Grid3x3, List,
  Package
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface CompanyStorePageProps {
  companyId: string;
  onBack: () => void;
  onProductClick: (productId: string) => void;
}

export function CompanyStorePage({ companyId, onBack, onProductClick }: CompanyStorePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popular');

  // Mock company info
  const companies: Record<string, any> = {
    'company-1': {
      name: 'TechCorp',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200',
    },
    'company-2': {
      name: 'GameZone',
      logo: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=200',
    },
  };

  const company = companies[companyId] || companies['company-1'];

  // Mock products for this company
  const products = [
    {
      id: 'prod-1',
      name: 'Gaming Headset Pro X',
      price: 1499,
      originalPrice: 2499,
      discount: 40,
      rating: 4.5,
      reviews: 328,
      imageUrl: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=800',
      inStock: true,
    },
    {
      id: 'prod-2',
      name: 'Wireless Gaming Mouse',
      price: 899,
      originalPrice: 1499,
      discount: 40,
      rating: 4.7,
      reviews: 542,
      imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800',
      inStock: true,
    },
    {
      id: 'prod-3',
      name: 'Mechanical Keyboard RGB',
      price: 2499,
      originalPrice: 3999,
      discount: 38,
      rating: 4.6,
      reviews: 421,
      imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
      inStock: true,
    },
    {
      id: 'prod-6',
      name: 'USB-C Hub Adapter',
      price: 599,
      originalPrice: 999,
      discount: 40,
      rating: 4.2,
      reviews: 189,
      imageUrl: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800',
      inStock: true,
    },
  ];

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-border">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={company.logo}
                  alt={company.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3>{company.name} Store</h3>
                <p className="text-xs text-muted-foreground">
                  {products.length} products
                </p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Sort Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Sort
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {sortOptions.map((option) => (
                  <DropdownMenuItem
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={sortBy === option.value ? 'bg-orange-50' : ''}
                  >
                    {option.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* View Mode Toggle */}
            <div className="ml-auto flex gap-1 border border-border rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-orange-100 text-orange-700'
                    : 'hover:bg-gray-100'
                }`}
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'list'
                    ? 'bg-orange-100 text-orange-700'
                    : 'hover:bg-gray-100'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid/List */}
      <div className="p-4">
        {sortedProducts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No products found</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-3">
            {sortedProducts.map((product) => (
              <Card
                key={product.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onProductClick(product.id)}
              >
                <div className="relative aspect-square bg-gray-100">
                  <ImageWithFallback
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.discount > 0 && (
                    <Badge className="absolute top-2 right-2 bg-orange-600 text-white">
                      {product.discount}% OFF
                    </Badge>
                  )}
                </div>
                <div className="p-3">
                  <h4 className="mb-2 line-clamp-2 text-sm">{product.name}</h4>
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                    <span className="text-xs">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <p className="text-sm text-orange-600">₹{product.price}</p>
                    {product.discount > 0 && (
                      <span className="text-xs text-muted-foreground line-through">
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {sortedProducts.map((product) => (
              <Card
                key={product.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onProductClick(product.id)}
              >
                <div className="flex gap-3 p-3">
                  <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="mb-1 line-clamp-2 text-sm">{product.name}</h4>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <span className="text-xs">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">
                        ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-orange-600">₹{product.price}</p>
                      {product.discount > 0 && (
                        <>
                          <span className="text-xs text-muted-foreground line-through">
                            ₹{product.originalPrice}
                          </span>
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            {product.discount}% OFF
                          </Badge>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
