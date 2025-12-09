import React from "react";
import { Link, Outlet } from "react-router-dom";
function Products(){
    return(
        <div>
            <h1>hello im from Products</h1>
             <Link to="Electronics">Electronics</Link>
         <Link to="Mobiles">Mobiles</Link>
         <Outlet/>
        </div>
    )
}

export default Products;