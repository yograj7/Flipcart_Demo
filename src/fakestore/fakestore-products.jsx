import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";


export function FakestoreProducts(){
    const [products, setproducts] = useState([{id:0,image:null}]);

    let params = useParams();

    function LoadProducts(){
        axios.get(`https://fakestoreapi.com/products/category/${params.category}`)
        .then(respose=>{
            setproducts(respose.data);
        })
    }

    useEffect(()=>{
        LoadProducts();
    },[])

    return(
    <>
        <div>
            <h4>{params.category.toUpperCase()}</h4>
            <div className=" d-flex flex-wrap justify-content-between overflow-auto" style={{height:"600px"}} >
                {
                    products.map(product => 
                        <div key={product.id} className="card m-2" style={{width:'250px'}}>
                            <img className=" card-img-top" src={product.image} height={200}  />
                            <div className=" card-body">
                               <span>Cateory : {params.category.toUpperCase()}</span> 
                            </div>
                            <div className=" card-footer d-flex justify-content-between">
                           <Link className="btn btn-primary  text-white" to={`/details${product.id}`}>Details</Link>
                            <button className=" btn btn-warning bi bi-cart3" >Add to cart</button>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    </>);
}