
interface RideDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    rideDetails: any | null;
    loading: boolean;
}

const RideDetailsModal = ({ isOpen, onClose, rideDetails, loading }: RideDetailsModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/5 backdrop-blur-sm bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-800">Ride Details</h2>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700 text-2xl"
                        >
                            ×
                        </button>
                    </div>

                  
                    {loading && (
                        <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto"></div>
                            <p className="mt-2 text-gray-600">Loading ride details...</p>
                        </div>
                    )}

                    {!loading && rideDetails && (
                        <div className="space-y-4">
                       
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-2">Customer Information</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Name:</span>
                                        <span className="font-medium">{rideDetails.customerName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Email:</span>
                                        <span className="font-medium">{rideDetails.userEmail}</span>
                                    </div>
                                </div>
                            </div>

                      
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-2">Ride Information</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Pickup:</span>
                                        <span className="font-medium text-right">{rideDetails.pickup}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Destination:</span>
                                        <span className="font-medium text-right">{rideDetails.destination}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Vehicle Type:</span>
                                        <span className="font-medium capitalize">{rideDetails.vehicleType}</span>
                                    </div>
                                </div>
                            </div>

                  
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-2">Driver & Fare</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Driver:</span>
                                        <span className="font-medium">{rideDetails.driverName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Estimated Arrival:</span>
                                        <span className="font-medium text-green-600">{rideDetails.estimatedArrival}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Fare:</span>
                                        <span className="font-bold text-lg text-red-600">${rideDetails.fare}</span>
                                    </div>
                                </div>
                            </div>

                       
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-2">Timestamps</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Created:</span>
                                        <span className="font-medium">
                                            {new Date(rideDetails.createdAt).toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Last Updated:</span>
                                        <span className="font-medium">
                                            {new Date(rideDetails.updatedAt).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {!loading && !rideDetails && (
                        <div className="text-center py-8">
                            <p className="text-red-600">Failed to load ride details</p>
                        </div>
                    )}
                </div>

           
                <div className="border-t p-4 bg-gray-50">
                    <button
                        onClick={onClose}
                        className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RideDetailsModal;