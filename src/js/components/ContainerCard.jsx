import React from "react";
import Card from "./Card"

const ContainerCard = () => {

    return (

        <div className = "container">
            <div className = "row">
                <div className = "col-sm-12 col-md-6 col-lg-3">
                <Card/>
                </div>
                 <div className = "col-sm-12 col-md-6 col-lg-3">
                <Card/>
                 </div>
                 <div className = "col-sm-12 col-md-6 col-lg-3">
                <Card/>
                 </div>
                 <div className = "col-sm-12 col-md-6 col-lg-3">
                <Card/>
                 </div>
            
            </div>
            
        </div>
        



    )
}

export default ContainerCard