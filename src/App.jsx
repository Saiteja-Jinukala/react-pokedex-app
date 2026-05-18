import React from 'react'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import All from './components/All'
import Fire from "./components/Fire";
import Water from "./components/Water";
import Grass from "./components/Grass";
import Electric from "./components/Electric";

function App() {
  

  return (
    <BrowserRouter>
      
      <Routes>
        <Route path='/' Component={All}></Route>

        <Route path="/fire" Component={Fire } />

        <Route path="/water" Component={Water } />

        <Route path="/grass" Component={Grass} />

        <Route path="/electric" Component={Electric} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
