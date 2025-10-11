"use client"
import { getUserRide, getRideDetails, getOrderDetails, getUserOrder } from "@/components/helpers/handleApiCalls";
import OrderDetailsModal from "@/components/orderDetailsModel";
import OrderCart from "@/components/ordersCart";
import RideCart from "@/components/RideCart";
import RideDetailsModal from "@/components/RideDetailsModel";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

const OrderConfirmPage = () => {
    const user = useSession();
    const [orders, setOrders] = useState<any[]>([]);
    const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedOrderDetails, setSelectedOrderDetails] = useState<any>(null);
    const [loadingDetails, setLoadingDetails] = useState(false);



    useEffect(() => {
        getUserOrder(user.data?.user.email as string)
            .then(res => setOrders(res));
    }, [user]);

    const handleCardClick = async (orderId: string) => {
        setSelectedOrderId(orderId);
        setIsModalOpen(true);
        setLoadingDetails(true);
        
        try {
         
            const orderDetails = await getOrderDetails(orderId);
            setSelectedOrderDetails(orderDetails);
        } catch (error) {
            console.error("Error fetching order details:", error);
        } finally {
            setLoadingDetails(false);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedOrderId(null);
        setSelectedOrderDetails(null);
    };

    return (
        <div className="space-y-5 my-10">
            {orders.map((order: any, idx) => (
                <OrderCart
                    key={order._id || idx} 
                   order={order}
                    onCardClick={handleCardClick}
                />
            ))}
            
            <OrderDetailsModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
             orderDetails={selectedOrderDetails}
                loading={loadingDetails}
            />
        </div>
    );
};

export default OrderConfirmPage;