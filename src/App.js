import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import Signup from './components/Signup';
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'
import Signin from './components/Signin';
import Addproduct from './components/Addproducts';
import './App.css'
import Cards from './components/Cards';
import Footer from './components/Footer';



function App() {
  return (
    <>
    {/* Navbar */}
    <Router>
    <div className="App-container">
    <header className='navbar-container'>
      
      <nav className="navbar">
           
          <h2 className="logo-text">Axion Devices</h2>
          
              
              <Link to="/Aboutus"><a href="/About us" className="nav-links">About us</a></Link>
              <Link to="/Signup"><a href="/Signup" className="nav-links" target='_blank'>SignUp</a></Link>
              <Link to="/Signin"><a href="/Signin"  className="nav-links">Signin</a></Link>
              <Link to="/Addproduct"><a href="/Addproduct"  className="nav-links">AddProduct</a></Link>


                  </nav>
                </header>
                {/*Routing all links*/}
                <Routes>
                  
                  <Route path='/Signup'element={<Signup/>}></Route>
                  <Route path='/Signin'element={<Signin/>}></Route>
                  <Route path='/About us'element={<Signup/>}></Route>
                  <Route path='/Addproduct'element={<Addproduct/>}></Route>
                </Routes>
        </div>
      </Router>
  
  
  {/* Hero section */}
    <section className='hero-section'>
      <div className='hero-text'>
      <h2 className='hero-title'>
        Power Your Life with Premium Tech
      </h2>
      <p className='hero-description'>
        We sell devices to people who know the difference between good and great. Axion Devices are sell with transparency and are backed by a guarantee that means something.
      </p>
      <div className='hero-btn'>
      <input  className='btn' id='order'type='submit'value='Order Now'></input>
      <input  className='btn' id='learn' type='submit' value='Learn More'></input>
      </div>
      </div>
    </section>
    {/* Featured products List*/}
    {/* Opening of card */}
    <div>
     <h2 className='Card-title'>Popular products</h2>
    </div>
    <Cards/>
    <Cards/>
    <Cards/>
    <Cards/>
    <Cards/>
    <Cards/>
    <Cards/>
    <Cards/>
   
    <Footer/>
    </> 
);
}

export default App;
