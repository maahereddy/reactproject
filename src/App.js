// import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services'
import Products from './components/Products';
import Electronics from './components/Electronics';
import Mobiles from './components/Mobiles';
// import User from './components/User';
import Error from './components/Error';
import ErrorBoundary from './components/ErrorBoundary';
import Result from './components/Result';
import Boot from './components/Boot';
import Axios from './components/Axios'

function App() {
  return (
    <div className="App">
      {/* <BrowserRouter>
       <Navbar/>
       <Routes>
        <Route path="/home" element={<Home/>}/>
         <Route path="/about" element={<About/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/Products" element={<Products/>}>
          <Route path="Electronics" element={<Electronics/>}/>
          <Route path="Mobiles" element={<Mobiles/>}/>
          </Route>
          <Route path="/user" element={<User/>}/>
          <Error name="HELLO"/>

          
       </Routes>
      </BrowserRouter> */}
      
     {/* <Error name="HELLO"/> */}
     {/* <Result/> */}
     {/* <Boot/> */}
     <Axios/>

    </div>
    

  );
}

export default App;
