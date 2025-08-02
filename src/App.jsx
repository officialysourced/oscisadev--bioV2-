import { useState } from 'react'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook, faPencil, faUser } from '@fortawesome/free-solid-svg-icons'
import Snowfall from 'react-snowfall'

function App() {
  return (
    <>
      <div className="container">
        <Snowfall />
        <div className="about">
          <img 
            src="/public/vite.svg" 
            alt="App Logo" 
            className="logo"
          />
          <p>Hi! My name is OSC (Opensourcedtech) and i'm in love with coding. I've been programing since I was a kid with stuff like python, html css and js.(although I forgot most of python). I made this portfolio in simple React js, javascript, and   css!</p>
        </div>
        <div className="navbar">
          <FontAwesomeIcon icon={faBook} />
          <FontAwesomeIcon icon={faPencil} />
          <FontAwesomeIcon icon={faUser} />
        </div>
      </div>
    </>
  )
}

export default App
