import React from "react";
function Error(props){
    if(props.name="HELLO"){
        throw new Error("its an error");
    }
    else{
        return<h1>Hi{props.name}</h1>

    }

}

export default Error;