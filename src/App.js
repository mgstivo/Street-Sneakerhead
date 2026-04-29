
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import{BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import Signup from './components/Signup';
import Addproduct from './components/AddProduct';
import Mpesapayment from './components/MpesaPayment';
import Getproduct from './components/GetProduct';
import Signin from './components/Signin';
import Navbar from './components/Navbar';
import FooterSection from './components/Footer';
function App() {
  return (
    <Router>
    <div className="App">
      <Navbar className="m-4 p-10"/>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/addproduct' element={<Addproduct/>}/>
        <Route path='/' element={<Getproduct/>}/>
        <Route path='/makepayment' element={<Mpesapayment/>}/>

      </Routes>
      {/* Footer Section */}
      <FooterSection/>

      {/* App footer */}
      <div className='App-Footer'>
        <footer class="text-dark text-center">
            <h5>Developed by Stivo. &copy ;2026. All rights reserved</h5>
        </footer>
      </div>
    </div>
    </Router>
  );
}

export default App;
