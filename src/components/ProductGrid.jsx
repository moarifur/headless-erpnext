const ProductGrid = ({ items  }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {items.map((item) => (
                <div
                    key={item.name}
                    className="p-4 border rounded-xl shadow-sm bg-white"
                >
                    <h2 className="text-lg font-semibold">{item.item_name}</h2>
                    <p className="text-sm text-gray-500">Code: {item.item_code}</p>
                    <p className="text-sm text-gray-700">Price: {item.standard_rate}</p>
                </div>
            ))}
        </div>
    )
}

export default ProductGrid