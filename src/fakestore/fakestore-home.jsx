import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function FakestoreHome(){

    const [categories,setcategories] = useState([]);

    function LoadProducts(){
        axios.get(`https://fakestoreapi.com/products/categories`)
        .then(response =>{
            setcategories(response.data);
        })
    }

    useEffect(()=>{
         LoadProducts();
    },[]);

    return(
    <>
        <div>
            <h4>Home</h4>
            <ul className=" list-group w-25">{
                categories.map(category => 
                    <li className=" list-list-group-item list-group-item-info m-2" key={category} > <Link to={`products/${category}`}>{category.toUpperCase()}</Link></li>
                )
                
                }
            </ul>
        </div>
    </>);
}