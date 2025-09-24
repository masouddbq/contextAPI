import React, { useContext } from "react";
import ProdsContext from "../../Contexts/ProdsContext";

const Products = () => {
  const contextData = useContext(ProdsContext);
  return (
    <div className="container mx-auto p-4">
      {contextData.products.map((product) => (
        <div key={product.title} className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-center">{product.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.Infos.map((info) => (
              <div key={info.id} className="flex flex-col justify-center items-center p-4 border border-gray-200 rounded-lg shadow-md bg-white">
                <img src={info.image} alt={info.name} className="w-24 h-24 object-contain mb-2" />
                <h3 className="text-lg font-semibold mb-1">{info.name}</h3>
                <p className="text-green-600 font-bold mb-2">${info.price.toLocaleString()}</p>
                <button 
                  onClick={() => {
                    console.log('Adding product:', info.name, 'with ID:', info.id);
                    console.log('Current cart:', contextData.cart);
                    
                    const existingItem = contextData.cart.find(item => item.id === info.id);
                    if (existingItem) {
                      // اگر محصول قبلاً در سبد است، تعداد آن را افزایش می‌دهیم
                      console.log('Product exists, increasing quantity');
                      contextData.setCart(contextData.cart.map(item =>
                        item.id === info.id 
                          ? { ...item, quantity: item.quantity + 1 }
                          : item
                      ));
                    } else {
                      // اگر محصول جدید است، آن را با quantity = 1 اضافه می‌کنیم
                      console.log('New product, adding to cart');
                      contextData.setCart([...contextData.cart, { ...info, quantity: 1 }]);
                    }
                    contextData.setIsShowToast(true);
                    setTimeout(() => contextData.setIsShowToast(false), 3000);
                  }} 
                  className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
