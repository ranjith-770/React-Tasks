import React from 'react'
import Header from './Header';
import Footer from './Footer';
import Menuitem from './Menuitem';
import Menuitem2 from './Menuitem2';
import Menuitem3 from './Menuitem3';
import Menuitem4 from './Menuitem4';
import './style.css'; 

const App = () => {

  return (
    <div>
      <Header />   
      <Menuitem />
      <Menuitem2 />
      <Menuitem3 />
      <Menuitem4 />
      <Footer />
    </div>
  )
}

export default App

