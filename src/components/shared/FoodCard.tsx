// components/FoodCard.tsx
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, Star } from 'lucide-react';
import { IRestaurant } from '@/types/types';
import Link from 'next/link';


interface FoodCardProps {
  restaurant: IRestaurant;
}

const FoodCard = ({ restaurant }: FoodCardProps) => {
  const { _id,name, cuisineType, image, deliveryTime, menu } = restaurant;
  
  // Get the first menu item for display
  const featuredItem = menu[0];
  // Calculate average price or use first item's price
  const startingPrice = Math.min(...menu.map(item => item.price));

  return (
    <Card className=" overflow-hidden rounded-2xl border-0 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Restaurant Image */}
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
        {/* Delivery Time Badge */}
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 backdrop-blur-sm">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 " />
            <span className="text-xs font-semibold text-gray-700">{deliveryTime}</span>
          </div>
        </div>
        
        {/* Cuisine Type Badge */}
        <div className="absolute right-3 top-3 rounded-full bg-black/80 px-3 py-1.5 backdrop-blur-sm">
          <span className="text-xs font-medium text-white">{cuisineType}</span>
        </div>
      </div>

      <CardContent className="p-5">
        {/* Restaurant Name & Info */}
        <div className="mb-3">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{name}</h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-1">{cuisineType} cuisine</p>
        </div>

        {/* Featured Menu Item */}
        {featuredItem && (
          <div className="mb-4 flex items-center gap-3">
            <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg">
              <Image
                src={featuredItem.image}
                alt={featuredItem.name}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-900 line-clamp-1">
                {featuredItem.name}
              </p>
              <p className="text-lg font-bold ">
                {featuredItem.price.toFixed(2)} tk
              </p>
            </div>
          </div>
        )}

        {/* Pricing & CTA */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium text-gray-700">4.5</span>
            </div>
            <span className="text-sm text-gray-500">•</span>
            <span className="text-sm font-medium text-gray-700">
              From {startingPrice.toFixed(2)} tk
            </span>
          </div>
          
 <Link href={`/foods/${_id}`}>
 <button className="rounded-lg  bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2">
 Get Started
          </button>
 </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default FoodCard;