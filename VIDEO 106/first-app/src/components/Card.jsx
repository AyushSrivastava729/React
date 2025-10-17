import React from 'react'
import "./Card.css"
const Card = (props) => {
    return (
        <div className='card' style={{ overflow: "hidden" }}>
            <img src="https://fsa2-assets.imgix.net/assets/Legacy-Media-Imports/image1_190330_150225.jpg?auto=compress%2Cformat&crop=focalpoint&domain=fsa2-assets.imgix.net&fit=crop&fp-x=0.5&fp-y=0.5&h=800&ixlib=php-3.3.1&w=1200" alt="" width={233} style={{ border: "2px solid black" }} />
            <h1>{props.title}</h1>
            <p>{props.description}</p>

        </div>
    )
}

export default Card
