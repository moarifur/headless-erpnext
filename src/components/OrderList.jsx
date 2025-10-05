const OrderList = ({ orders  }) => {
    return (
        <div className="space-y-4">
            {orders.map((order) => (
                <div
                    key={order.name}
                    className="p-4 bg-white rounded-xl shadow border"
                >
                    <h3 className="font-semibold text-lg">Order {order.name}</h3>
                    <p className="text-sm text-gray-500">Customer: {order.customer}</p>
                    <p className="text-sm text-gray-500">Date: {order.transaction_date}</p>
                    <p className="text-sm font-medium text-green-600">
                        Total: {order.grand_total}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default OrderList