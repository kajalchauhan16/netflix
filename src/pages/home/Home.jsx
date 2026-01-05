import React from 'react'
import PrivateLayout from '../../components/PrivateLayout'
import Index from './Index'
import Movies from './Movies'
import Reasons from './Reasons'
import FAQ from './FAQ'
import Footer from '../../components/Footer'


const Home = () => {
  return (
<>
<Index />
<Movies/>
<Reasons />
<FAQ/>
<Footer />

</>
    
  )
}

export default Home


