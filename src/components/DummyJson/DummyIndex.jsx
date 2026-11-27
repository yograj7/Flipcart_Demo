import axios from "axios";
import { useEffect, useState } from "react"
import DummyProduct from "./DummyProduct";

const DummyIndex = () => {

    const[products,setProducts] = useState([]);

    useEffect(()=>{
        axios.get("https://dummyjson.com/products")
        .then(res=>{
            setProducts(res.data.products);
        })

    },[])


  return (
    <div> 
       { 
       products.map((product)=>(
            <DummyProduct product={product} />
        ))
        }
    </div>
  )
}

export default DummyIndex
