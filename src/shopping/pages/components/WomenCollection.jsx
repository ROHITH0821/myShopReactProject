import React from 'react'

const WomenCollection = (props) => {
    const {image1,image2,image3,image4,image5} = props.womenFastion
  return (
    <div>
        <h2>WOMEN COLLECTION</h2>
        <div className="images">
            <img src={image1}/>
            <img src={image2}/>
            <img src={image3}/>
            <img src={image4}/>
            <img src={image5}/>
        </div>
    </div>
  )
}

export default WomenCollection
