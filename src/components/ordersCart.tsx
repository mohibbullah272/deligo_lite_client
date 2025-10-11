const OrderCart = ({ order, onCardClick }: { order: any; onCardClick: (orderId: string) => void }) => {
    const handleClick = () => {
        onCardClick(order._id);
    };

    const totalItems = order.items.reduce((sum: number, item: any) => sum + item.quantity, 0);

    return (
        <div 
            className="hover:scale-105 max-w-4xl mx-auto bg-white/10 backdrop-blur-lg shadow-md p-5 cursor-pointer rounded-lg border border-gray-200 transition-all duration-300"
            onClick={handleClick}
        >
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="font-semibold text-gray-800">{order.customerName}</h3>
                    <p className="text-sm text-gray-600">
                        {totalItems} item{totalItems > 1 ? 's' : ''} • {order.estimatedDelivery}
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-xl font-bold text-green-600">${order.totalAmount}</p>
                    <p className="text-xs text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                </div>
            </div>
            
          
            <div className="mt-2">
                <p className="text-sm text-gray-700 truncate">
                    {order.items.map((item: any) => `${item.quantity}x ${item.name}`).join(', ')}
                </p>
            </div>
        </div>
    );
};

export default OrderCart;