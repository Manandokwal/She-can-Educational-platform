import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ArrowLeft, Search, Building2, Users, Package, Trophy } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CompaniesListPageProps {
  onBack: () => void;
  onCompanyClick: (companyId: string) => void;
}

export function CompaniesListPage({ onBack, onCompanyClick }: CompaniesListPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock companies data with logos
  const companies = [
    {
      id: 'company-1',
      name: 'TechCorp',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200',
      description: 'Leading technology solutions provider',
      followers: 12500,
      products: 45,
      contests: 8,
      verified: true,
    },
    {
      id: 'company-2',
      name: 'GameZone',
      logo: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=200',
      description: 'Gaming gear and accessories',
      followers: 8900,
      products: 32,
      contests: 12,
      verified: true,
    },
    {
      id: 'company-3',
      name: 'FitLife',
      logo: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200',
      description: 'Premium fitness and wellness products',
      followers: 15200,
      products: 28,
      contests: 5,
      verified: true,
    },
    {
      id: 'company-4',
      name: 'SmartHome',
      logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200',
      description: 'Smart home solutions',
      followers: 6700,
      products: 19,
      contests: 3,
      verified: false,
    },
    {
      id: 'company-5',
      name: 'AudioPro',
      logo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
      description: 'Premium audio equipment',
      followers: 9800,
      products: 24,
      contests: 6,
      verified: true,
    },
    {
      id: 'company-6',
      name: 'StyleHub',
      logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200',
      description: 'Fashion and lifestyle brand',
      followers: 11300,
      products: 56,
      contests: 4,
      verified: true,
    },
  ];

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    company.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            <h2>All Companies</h2>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Companies Grid */}
      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-4">
          {filteredCompanies.length} companies found
        </p>

        {filteredCompanies.length === 0 ? (
          <div className="text-center py-12">
            <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No companies found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredCompanies.map((company) => (
              <Card
                key={company.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onCompanyClick(company.id)}
              >
                <div className="p-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden mb-3 mx-auto">
                    <ImageWithFallback
                      src={company.logo}
                      alt={company.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center mb-3">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <h4 className="text-sm">{company.name}</h4>
                      {company.verified && (
                        <Badge className="bg-teal-600 text-white h-4 px-1 text-xs">✓</Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {company.description}
                    </p>
                  </div>
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{(company.followers / 1000).toFixed(1)}K</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Package className="w-3 h-3" />
                        <span>{company.products}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Trophy className="w-3 h-3" />
                      <span>{company.contests} contests</span>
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
