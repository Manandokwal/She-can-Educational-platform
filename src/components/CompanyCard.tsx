import { Building2 } from 'lucide-react';

interface CompanyCardProps {
  id: string;
  name: string;
  logoUrl?: string;
  onClick?: (companyId: string) => void;
}

export function CompanyCard({ id, name, logoUrl, onClick }: CompanyCardProps) {
  return (
    <button
      onClick={() => onClick?.(id)}
      className="flex flex-col items-center gap-2 flex-shrink-0"
    >
      <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden shadow-sm border border-border">
        {logoUrl ? (
          <img src={logoUrl} alt={name} className="w-full h-full object-cover" />
        ) : (
          <Building2 className="w-8 h-8 text-gray-400" />
        )}
      </div>
      <p className="text-sm text-center max-w-[80px] truncate">{name}</p>
    </button>
  );
}
