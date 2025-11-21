import React from "react";

const cardStyle = {
    width: '100%',
}

const Card = () => {

    return (
        <div className="card" style={cardStyle}>
            <img src="https://imgs.search.brave.com/jU5z1J3CmbYnmP9lmRz_zs4LrzWMRGXdBI5RwSUyjcI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmlt/Z2ZsaXAuY29tLzQv/OXliazVsLmpwZw" className="card-img-top" alt="dame comida" />
            <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                <a href="#" className="btn btn-primary">Go somewhere</a>
            </div>
        </div>

    )
}

export default Card