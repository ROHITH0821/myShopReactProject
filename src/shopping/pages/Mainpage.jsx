import React, { use, useState } from 'react'
import Header from './components/header'
import Banner from './components/Banner'
import Photos from './components/Photos'
import Footer from './components/Footer'
import { Gents,Women } from './components/data'  
import WomenBanner from './components/WomenBanner'
import WomenCollection from './components/WomenCollection'
const Mainpage = () => {
    const [gentsFastion,setGentsFastion] = useState(Gents)
    const [womenFastion,setWomenFastion] =useState(Women)
  return (
    <div>
      <Header/>
      <Banner/>
      <Photos gentsFastion={gentsFastion}/> 
      <WomenBanner/>
      <WomenCollection womenFastion={womenFastion}/>
      <Footer/>
    </div>
  )
}

export default Mainpage
