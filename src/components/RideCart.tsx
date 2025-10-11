import { getVehicleIcon, getVehicleTypeText } from "./helpers/RideCardSwitch";

const RideCart = ({ ride, onCardClick }: { ride: any; onCardClick: (rideId: string) => void }) => {
    const handleClick = () => {
        onCardClick(ride._id);
    };

    return (
        <div 
            className="hover:scale-105 max-w-4xl mx-auto bg-white/10 backdrop-blur-lg shadow-md p-5 cursor-pointer"
            onClick={handleClick}
        >
            <div className={`p-6 rounded-xl border-2 shadow-sm hover:shadow-md transition-shadow duration-300`}>
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                        <span className="border-4 p-2 rounded-full border-black">
                            {getVehicleIcon(ride.vehicleType)}
                        </span>
                        <span className="text-lg font-semibold text-gray-800 capitalize">
                            {getVehicleTypeText(ride.vehicleType)}
                        </span>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">
                            ${ride.fare}
                        </div>
                        <div className="text-sm text-gray-500">Fare</div>
                    </div>
                </div>
                
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600">Driver:</span>
                        <span className="font-medium text-gray-800">{ride.driverName}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600">Arrival:</span>
                        <span className="font-medium text-green-600">{ride.estimatedArrival}</span>
                    </div>
                </div>
            </div> 
        </div>
    );
};

export default RideCart;