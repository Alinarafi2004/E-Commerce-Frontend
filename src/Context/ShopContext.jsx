import React, { createContext , useEffect, useState } from "react"
// import all_product from "../Components/Assets/all_product"
//created one context and initialize with null and this context saved in ShopContext.
export const ShopContext = createContext(null)

 //functionality add to cart button
    const getDefaultCart = ()=>{
        //{} -> empty object
        let cart={}
        for(let index=1;index<300+1;index++){
            cart[index] = 0;
        }
        return cart;

    }


const ShopContextProvider = (props)=>{
    const [all_product,setAll_Product] = useState([])//when array is empty then data is not show in men category 

    const [cartItems,setCartItems] = useState(getDefaultCart());
    // using that we can access these functions and values in any component.


    //when the E-Commerce web page will be loaded in that case all product will be fetched and if auth token will be available(line27-line30) when we add loggedIn in that case cart data will be fetched from the db and it will be saved in ShopContext and using that we will update the cart items in the cart page
    // useEffect(()=>{
    //     fetch('http://localhost:4000/api/products/allproducts')

    //         .then((response)=>response.json())
    //         .then((data)=>setAll_Product(data))

    //         if (localStorage.getItem('auth-token')) {
    //             fetch('http://localhost:4000/api/products/getCart',{
    //                 method:'POST',
    //                 headers:{
    //                     Accept:'application/form-data',
    //                     'auth-token':`${localStorage.getItem('auth-token')}`,
    //                     'Content-Type':'application/json',
    //                 },
    //                 body:"",

    //             }).then((response)=>response.json())

    //             .then((data)=>setCartItems(data));
    //         }
    // },[])


    useEffect(() => {
  fetch('http://localhost:4000/api/products/allproducts')
    .then((response) => response.json())
    .then((data) => setAll_Product(data));

  if (localStorage.getItem('auth-token')) {
    fetch('http://localhost:4000/api/products/getCart', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'auth-token': `${localStorage.getItem('auth-token')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}), // send empty object as JSON, not empty string
    })
      .then((response) => response.json())
      .then((data) => setCartItems(data));
  }
}, []);

    

    const addToCart = (itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        // console.log(cartItems);
//if our local storage has this auth token available it means we are logged in.
        if (localStorage.getItem('auth-token')) {
            fetch('http://localhost:4000/api/products/Addtocart',{
                method:'POST',
                headers:{
                    Accept:'application/form-data',

                    'auth-token':`${localStorage.getItem('auth-token')}`,

                    'Content-Type':'application/json',

                },
                body:JSON.stringify({"itemId":itemId}),
            })
            .then((response)=>response.json())

            .then((data)=>console.log(data));
        }
    }
    
    const removeFromCart = (itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))

        if (localStorage.getItem('auth-token')) {
            //remove product in cart and database also.
            fetch('http://localhost:4000/api/products/removeFromCart',{
                method:'POST',
                headers:{
                    Accept:'application/form-data',

                    'auth-token':`${localStorage.getItem('auth-token')}`,

                    'Content-Type':'application/json',

                },
                body:JSON.stringify({"itemId":itemId}),
            })
            .then((response)=>response.json())

            .then((data)=>console.log(data));


            
        }
    }
// cart total amount
    const getTotalCartAmount = ()=>{
        let totalAmount = 0;
        for(const item in cartItems){
            //if product_id = number(item) then we will get that product
            if(cartItems[item]>0){
                let itemInfo = all_product.find((product)=>product.id===Number(item));
                totalAmount += itemInfo.new_price * cartItems[item];
            }
            
        }
        return totalAmount;
    }
// cart total amount end

const getTotalCartItems = ()=>{
    let totalItems = 0;
//product quantity in totalItems variable
    for(const item in cartItems){
        if(cartItems[item]>0){
            totalItems += cartItems[item];
        }
    }
    return totalItems;
}


    const contextValue = {getTotalCartAmount,all_product,cartItems,addToCart,removeFromCart,getTotalCartItems}
   

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}    


export default ShopContextProvider;