const CustomerCard = ({ customer }) => {
    return (
        <div className="p-4 border rounded-xl shadow-sm bg-white">
            <h2 className="text-lg font-semibold">{customer.customer_name}</h2>
            <p className="text-sm text-gray-500">ID: {customer.name}</p>
            <p className="text-sm text-gray-600">Type: {customer.customer_type}</p>
        </div>
    );
}

export default CustomerCard