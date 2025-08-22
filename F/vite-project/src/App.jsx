import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from 'axios';  
import './App.css'

function App() {
  const[products , setProducts] = useState([]);

  useEffect(()=>{
    const fetchData=async ()=>{
      const response = await axios.get ('http://localhost:3000/api/products');
      setProducts(response.data)
      console.log(response.data);
    }
    fetchData();
  },[])


return (
     <div>
      <h2>WELCOME</h2>
      {products.map((product)=> {
        return(
          <div>
        <h2>{product.title}</h2>
        <img src ={product.image} />
      </div>
    )
    })}
    </div>
    )
  }



export default App
