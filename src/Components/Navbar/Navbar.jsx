import React, { useContext } from 'react'
import './Navbar.css'
import { LiaOpencart } from 'react-icons/lia';
import ProdsContext from '../../Contexts/ProdsContext';

const Navbar = () => {
  const contextData = useContext(ProdsContext);
  
  const getTotalItems = () => {
    return contextData.cart.reduce((total, item) => total + item.quantity, 0);
  };
  
  return (
    <div className='flex bg-black w-full h-16 text-white justify-evenly items-center p-4'>
       <h2 className="cursor-pointer">ContextAPI</h2>
       <div className="flex justify-center items-center gap-2">
        <LiaOpencart className='text-2xl' />
        <h3 
          onClick={() => contextData.setIsShowCart(true)} 
          className="font-extrabold hover:cursor-pointer hover:scale-110 transition-transform"
        >
          Cart ({getTotalItems()})
        </h3>
       </div>
    </div>
  )
}

export default Navbar