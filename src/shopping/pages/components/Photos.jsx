import React from 'react'

const Photos = (props) => {
  const {image1,image2,image3,image4} = props.gentsFastion 
  return (
    <div>
      <h1>Men Collection</h1>
        <div className="images">
            <img src={image1}/>
            <img src={image2}/>
            <img src={image3}/>
            <img src={image4}/>
        </div>
    </div>
  )
}

export default Photos
