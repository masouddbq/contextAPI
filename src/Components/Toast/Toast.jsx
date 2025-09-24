import React,{useContext} from 'react'
import ProdsContext from '../../Contexts/ProdsContext';

const Toast = () => {
   const contextData = useContext(ProdsContext);

   if (!contextData.isShowToast) {
     return null;
   }

  return (
    <div className='fixed top-20 right-4 z-50 animate-slide-in'>
         <div className='w-80 bg-green-500 text-white p-4 rounded-lg shadow-lg flex justify-between items-center border border-green-600'>
            <h1 className='font-semibold'>Product added to cart!</h1>
            <button 
              className='text-white hover:text-gray-200 font-bold text-lg ml-2' 
              onClick={() => contextData.setIsShowToast(false)}
            >
              ×
            </button>
         </div>
    </div>
  )
}

export default Toast