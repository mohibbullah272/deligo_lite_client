import { Bike, Car, CarFrontIcon } from "lucide-react";

export const getVehicleIcon = (type:any) => {
    switch (type) {
      case 'car':
        return <Car className="w-6 h-6 text-blue-600" />;
      case 'bike':
        return <Bike className="w-6 h-6 text-green-600" />;
      case 'auto':
        return <CarFrontIcon className="w-6 h-6 text-orange-600" />;
      default:
        return <Car className="w-6 h-6 text-gray-600" />;
    }
  };

 export const getVehicleColor = (type:any) => {
    switch (type) {
      case 'car':
        return 'bg-stone-200 border-stone-200';
      case 'bike':
        return 'bg-slate-200 border-slate-200';
      case 'auto':
        return 'bg-orange-200 border-orange-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

 export const getVehicleTypeText = (type:any) => {
    switch (type) {
      case 'car':
        return 'Car';
      case 'bike':
        return 'Bike';
      case 'auto':
        return 'Auto';
      default:
        return type;
    }

}