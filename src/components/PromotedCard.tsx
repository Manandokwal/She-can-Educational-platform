import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';

interface PromotedCardProps {
  title: string;
  imageUrl: string;
  badge?: string;
  onClick?: () => void;
}

export function PromotedCard({
  title,
  imageUrl,
  badge,
  onClick,
}: PromotedCardProps) {
  return (
    <button
      onClick={onClick}
      className="relative flex-shrink-0 w-[300px] h-[180px] rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
    >
      <ImageWithFallback
        src={imageUrl}
        alt={title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute top-3 left-3 text-white">
        <h3 className="text-lg">{title}</h3>
      </div>
      {badge && (
        <Badge className="absolute top-3 right-3 bg-teal-500 text-white">
          {badge}
        </Badge>
      )}
    </button>
  );
}
