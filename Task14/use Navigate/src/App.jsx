import React from 'react'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Start from './Start'
import Quiz from './Quiz'
import Result from './Result'
import'./style.css'

const App = () => {
  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Start />}/>
    <Route path="/quiz" element={<Quiz />}/>
    <Route path="/result" element={<Result />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
