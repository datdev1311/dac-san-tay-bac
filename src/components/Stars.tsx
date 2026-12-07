import { Star } from 'lucide-react';

export default function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} trên 5 sao`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i <= rating ? 'fill-amber-400 text-amber-400' : 'fill-stone-200 text-stone-200'
          }`}
        />
      ))}
    </div>
  );
}
