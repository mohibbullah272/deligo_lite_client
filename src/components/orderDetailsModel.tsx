interface OrderDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    orderDetails: any | null;
    loading: boolean;
}

const OrderDetailsModal = ({ isOpen, onClose, orderDetails, loading }: OrderDetailsModalProps) => {
    if (!isOpen) return null;
console.log(orderDetails,"from ami")
    return (
        <div className="fixed inset-0 bg-black/5 backdrop-blur-sm bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-800">Order Details</h2>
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
                            <p className="mt-2 text-gray-600">Loading order details...</p>
                        </div>
                    )}

                    {!loading && orderDetails && (
                        <div className="space-y-4">
                            {/* Customer Information */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-2">Customer Information</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Name:</span>
                                        <span className="font-medium">{orderDetails.customerName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Email:</span>
                                        <span className="font-medium">{orderDetails.customerEmail}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Restaurant ID:</span>
                                        <span className="font-medium text-sm">{orderDetails.restaurantId}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-2">Order Items</h3>
                                <div className="space-y-3">
                                    {orderDetails.items.map((item: any, index: number) => (
                                        <div key={item._id || index} className="flex justify-between items-center p-3 bg-white rounded border">
                                            <div className="flex-1">
                                                <p className="font-medium text-gray-800">{item.name}</p>
                                                <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-gray-900">${item.price}</p>
                                                <p className="text-sm text-gray-600">each</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-2">Order Summary</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Total Items:</span>
                                        <span className="font-medium">
                                            {orderDetails.items.reduce((sum: number, item: any) => sum + item.quantity, 0)} items
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Subtotal:</span>
                                        <span className="font-medium">
                                            ${orderDetails.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between border-t pt-2">
                                        <span className="text-gray-800 font-semibold">Total Amount:</span>
                                        <span className="font-bold text-lg text-red-600">${orderDetails.totalAmount}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Delivery Information */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-2">Delivery Information</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Estimated Delivery:</span>
                                        <span className="font-medium text-green-600">{orderDetails.estimatedDelivery}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Timestamps */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-2">Order Timestamps</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Order Created:</span>
                                        <span className="font-medium">
                                            {new Date(orderDetails.createdAt).toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Last Updated:</span>
                                        <span className="font-medium">
                                            {new Date(orderDetails.updatedAt).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {!loading && !orderDetails && (
                        <div className="text-center py-8">
                            <p className="text-red-600">Failed to load order details</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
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

export default OrderDetailsModal;