import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import {BrowserRouter as Router,Routes,Route, BrowserRouter} from 'react-router-dom'
import Form from './components/Form'
import Data from './components/Data'
import Update from './components/Update'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
    <Route path='/' element={<Form/>}/>
    <Route path='/data' element={<Data/>}/>
    <Route path='/edit/:id' element={<Update/>}/>

    </Routes>
    
    </BrowserRouter>
     
  )
}

export default App
