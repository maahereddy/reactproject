import React from "react";
import { Link } from "react-router-dom";
import images from "./free.jpg"
function Electronics(){
    return(
        <div>
            <h1>hello im from Products</h1>
            <img src={images} height={"200"} width={"200"} />
            <img src={images} height={"200"} width={"200"} />


        </div>
    )
}

export default Electronics;