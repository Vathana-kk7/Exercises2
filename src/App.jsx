import React from 'react'
import Hero from './Components/Hero'
import { Dataprovider } from './Context/Datacontext'

function App() {
  return (
    <div>
      <header>
        <Dataprovider>
          <Hero/> 
        </Dataprovider>
      </header>
    </div>
  )
}

export default App
