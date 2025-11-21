import React from "react";

const Jumbotron = () => {

    return (
        <div className="container">
            <div className="jumbotron bg-secondary-subtle my-4 p-3 border border-success-subtle rounded-3">
                <h1 className="display-4 fs-1">Hello, world!</h1>
                <p className="lead">This is a simple hero unit, a simple jumbotron-style component for calling extra attention to featured content or information.</p>
                <p>It uses utility classes for typography and spacing to space content out within the larger container.</p>
                <p className="lead">
                    <a className="btn btn-primary btn-lg my-4" href="#" role="button">Learn more</a>
                </p>
            </div>
        </div>)
}

export default Jumbotron 