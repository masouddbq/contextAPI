import React,{useContext} from 'react'
import ProdsContext from '../../Contexts/ProdsContext'

const Cart = () => {
  const contextData = useContext(ProdsContext);
  
  const removeFromCart = (itemId) => {
    contextData.setCart(contextData.cart.filter((item) => item.id !== itemId));
  };

  const decreaseQuantity = (itemId) => {
    contextData.setCart(contextData.cart.map(item =>
      item.id === itemId && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter(item => item.quantity > 0));
  };

  const increaseQuantity = (itemId) => {
    contextData.setCart(contextData.cart.map(item =>
      item.id === itemId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  const getTotalPrice = () => {
    return contextData.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return contextData.cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className='fixed top-0 right-0 w-80 h-full z-50 bg-white shadow-2xl border-l border-gray-200 overflow-y-auto'>
      <div className='p-4'>
        <div className='flex justify-between items-center mb-4'>
          <h1 className='text-2xl font-bold text-gray-800'>Shopping Cart</h1>
          <button 
            onClick={() => contextData.setIsShowCart(false)}
            className='text-gray-500 hover:text-gray-700 text-2xl font-bold'
          >
            ×
          </button>
        </div>
        
        {contextData.cart.length === 0 ? (
          <div className='text-center py-8'>
            <p className='text-gray-500'>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className='space-y-3'>
              {contextData.cart.map((item, index) => (
                <div key={`${item.id}-${index}`} className='p-3 border border-gray-200 rounded-lg bg-gray-50'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center space-x-3'>
                      <img src={item.image} alt={item.name} className='w-12 h-12 object-contain' />
                      <div>
                        <h3 className='font-semibold text-gray-800'>{item.name}</h3>
                        <p className='text-green-600 font-bold'>${item.price.toLocaleString()}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className='text-red-500 hover:text-red-700 font-bold text-lg'
                    >
                      ×
                    </button>
                  </div>
                  
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center space-x-2'>
                      <button 
                        onClick={() => decreaseQuantity(item.id)}
                        className='bg-gray-200 hover:bg-gray-300 text-gray-700 w-8 h-8 rounded-full flex items-center justify-center font-bold'
                      >
                        -
                      </button>
                      <span className='font-semibold text-lg min-w-[2rem] text-center'>
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => increaseQuantity(item.id)}
                        className='bg-gray-200 hover:bg-gray-300 text-gray-700 w-8 h-8 rounded-full flex items-center justify-center font-bold'
                      >
                        +
                      </button>
                    </div>
                    <div className='text-right'>
                      <p className='text-green-600 font-bold'>
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className='mt-6 pt-4 border-t border-gray-200'>
              <div className='flex justify-between items-center mb-2'>
                <span className='text-sm text-gray-600'>Items: {getTotalItems()}</span>
                <span className='text-sm text-gray-600'>Products: {contextData.cart.length}</span>
              </div>
              <div className='flex justify-between items-center mb-4'>
                <span className='text-lg font-semibold'>Total:</span>
                <span className='text-green-600 font-bold text-xl'>${getTotalPrice().toLocaleString()}</span>
              </div>
              <button className='w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors'>
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Cart