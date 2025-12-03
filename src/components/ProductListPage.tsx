import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Search, SlidersHorizontal, ArrowUpDown, Star, TrendingUp, 
  Package, Grid3x3, List, X
} from 'lucide-react';
import { Input } from './ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import { Separator } from './ui/separator';
import { Label } from './ui/label';
import { Slider } from './ui/slider';

interface ProductListPageProps {
  onProductClick: (productId: string) => void;
}

export function ProductListPage({ onProductClick }: ProductListPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popular');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  // Mock products data
  const products = [
    {
      id: 'prod-1',
      name: 'Gaming Headset Pro X',
      brand: 'TechAudio',
      price: 1499,
      originalPrice: 2499,
      discount: 40,
      rating: 4.5,
      reviews: 328,
      imageUrl: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=800',
      category: 'Electronics',
      inStock: true,
      owners: 1250,
    },
    {
      id: 'prod-2',
      name: 'Wireless Gaming Mouse',
      brand: 'GameTech',
      price: 899,
      originalPrice: 1499,
      discount: 40,
      rating: 4.7,
      reviews: 542,
      imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800',
      category: 'Electronics',
      inStock: true,
      owners: 2100,
    },
    {
      id: 'prod-3',
      name: 'Mechanical Keyboard RGB',
      brand: 'KeyMaster',
      price: 2499,
      originalPrice: 3999,
      discount: 38,
      rating: 4.6,
      reviews: 421,
      imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
      category: 'Electronics',
      inStock: true,
      owners: 890,
    },
    {
      id: 'prod-4',
      name: 'Premium Sports Bottle',
      brand: 'FitGear',
      price: 399,
      originalPrice: 699,
      discount: 43,
      rating: 4.3,
      reviews: 156,
      imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800',
      category: 'Lifestyle',
      inStock: true,
      owners: 3200,
    },
    {
      id: 'prod-5',
      name: 'Bluetooth Speaker Pro',
      brand: 'SoundWave',
      price: 1999,
      originalPrice: 3499,
      discount: 43,
      rating: 4.8,
      reviews: 687,
      imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800',
      category: 'Electronics',
      inStock: false,
      owners: 1580,
    },
    {
      id: 'prod-6',
      name: 'Fitness Tracker Band',
      brand: 'HealthTech',
      price: 1299,
      originalPrice: 2199,
      discount: 41,
      rating: 4.4,
      reviews: 234,
      imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800',
      category: 'Wearables',
      inStock: true,
      owners: 1890,
    },
    {
      id: 'prod-7',
      name: 'Laptop Backpack',
      brand: 'TravelPro',
      price: 799,
      originalPrice: 1299,
      discount: 38,
      rating: 4.5,
      reviews: 312,
      imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      category: 'Accessories',
      inStock: true,
      owners: 2450,
    },
    {
      id: 'prod-8',
      name: 'USB-C Hub Adapter',
      brand: 'ConnectMax',
      price: 599,
      originalPrice: 999,
      discount: 40,
      rating: 4.2,
      reviews: 189,
      imageUrl: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800',
      category: 'Accessories',
      inStock: true,
      owners: 1670,
    },
  ];

  const categories = ['All', 'Electronics', 'Lifestyle', 'Wearables', 'Accessories'];
  const brands = ['TechAudio', 'GameTech', 'KeyMaster', 'FitGear', 'SoundWave', 'HealthTech', 'TravelPro', 'ConnectMax'];
  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' },
  ];

  // Filter and sort logic
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || 
                           selectedCategories.includes(product.category);
    const matchesBrand = selectedBrands.length === 0 || 
                        selectedBrands.includes(product.brand);
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'popular':
        return b.owners - a.owners;
      default:
        return 0;
    }
  });

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange([0, 5000]);
  };

  const activeFiltersCount = selectedCategories.length + selectedBrands.length + 
                            (priceRange[0] !== 0 || priceRange[1] !== 5000 ? 1 : 0);

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Search and Controls */}
      <div className="sticky top-0 z-20 bg-white border-b border-border">
        <div className="p-4 space-y-3">
          {/* Search Bar */}
          <div className="relative">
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
            {/* Filter Button */}
            <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 relative">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center bg-orange-600 text-white text-xs">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>

                <div className="mt-6 space-y-6">
                  {/* Categories */}
                  <div>
                    <Label className="mb-3 block">Categories</Label>
                    <div className="space-y-2">
                      {categories.filter(c => c !== 'All').map((category) => (
                        <button
                          key={category}
                          onClick={() => toggleCategory(category)}
                          className={`w-full p-2 rounded-lg text-left text-sm transition-colors ${
                            selectedCategories.includes(category)
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Brands */}
                  <div>
                    <Label className="mb-3 block">Brands</Label>
                    <div className="space-y-2">
                      {brands.map((brand) => (
                        <button
                          key={brand}
                          onClick={() => toggleBrand(brand)}
                          className={`w-full p-2 rounded-lg text-left text-sm transition-colors ${
                            selectedBrands.includes(brand)
                              ? 'bg-teal-100 text-teal-700'
                              : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Price Range */}
                  <div>
                    <Label className="mb-3 block">
                      Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                    </Label>
                    <Slider
                      min={0}
                      max={5000}
                      step={100}
                      value={priceRange}
                      onValueChange={setPriceRange}
                      className="mt-2"
                    />
                  </div>

                  <Separator />

                  {/* Clear Filters */}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={clearFilters}
                    disabled={activeFiltersCount === 0}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Clear All Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            {/* Sort Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <ArrowUpDown className="w-4 h-4" />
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

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {selectedCategories.map((cat) => (
                <Badge key={cat} variant="secondary" className="gap-1">
                  {cat}
                  <button onClick={() => toggleCategory(cat)}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
              {selectedBrands.map((brand) => (
                <Badge key={brand} variant="secondary" className="gap-1">
                  {brand}
                  <button onClick={() => toggleBrand(brand)}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Products Grid/List */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {sortedProducts.length} products found
          </p>
        </div>

        {sortedProducts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No products found</p>
            <Button variant="outline" className="mt-4" onClick={clearFilters}>
              Clear Filters
            </Button>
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
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Badge variant="secondary">Out of Stock</Badge>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-xs text-teal-600 mb-1">{product.brand}</p>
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
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Badge variant="secondary" className="text-xs">Out</Badge>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-teal-600 mb-1">{product.brand}</p>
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
