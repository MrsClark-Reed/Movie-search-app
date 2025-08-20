import { useState } from 'react'
import './App.css'
import Header from './assets/components/Header/header'
import Footer from './assets/components/Footer/footer'
import Movies from './assets/components/Movies/movies'

function App() {
 

  return (
    <>
      <div>
      <Header />
      </div>
      <h1></h1>
      <div className="app">
        <main>
          <Movies/>
        </main>
        <p>
          <br />
        </p>
       
      </div>

      <Footer />
    </>
  )
}

export default App
