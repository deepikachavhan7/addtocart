import { useState } from 'react'

import './App.css'

function App() {

  const [cart, setCart] = useState([]);
  const products = [
    { id: 1, name: 'Shoes', price: 999 },
    { id: 2, name: 'Shirt', price: 499 },
    { id: 3, name: 'Jeans', price: 799 }
  ];

  const handleAddtoCart =(product) =>{

    const isAlreadyExist = cart.find(item => item.id === product.id)
    if(!isAlreadyExist){
      setCart([...cart,{...product,quantity:1}])
    }else{
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    }
  }

  const handleRemoveFromCart =(id) =>{
    setCart(cart.filter((item)=> item.id !== id ))


  } 
  
  const getTotal = () => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };
  return (
    <>
     
      <div style={{padding:"20px"}}>

        <h2>
          products
        </h2>
        {products.map((product)=>(
          <div key={product.id}>
          {product.name} - {product.price}
          <button onClick={() => handleAddtoCart(product)}> Cart</button>
          </div>
         

        ))}

{console.log("set",cart)}
        <h2>Carts</h2>
        {cart.length === 0 ? "Cart is empty":(
        
          cart.map((item)=>(
            <div key={item.id}>
             {item.name} x {item.quantity} = {item.price * item.quantity}
             <button onClick={() => handleRemoveFromCart(item.id)}>Remove</button>

            </div>
          ))
        )}

        <h2>Total price : {getTotal()}</h2>
      </div>
    </>
  )
}

export default App
