import { CartContext } from "./CartContext";
import { useState } from "react";


export const CartProvider = ({ children }) => {

const [Cart , setCart] = useState ();


    return (
        <CartContext.Provider value={{}}>
            {children}
        </CartContext.Provider>
    )

}