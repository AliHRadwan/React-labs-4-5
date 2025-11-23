import { BrowserRouter, Routes, Route } from 'react-router';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NavBar from './components/NavBar/NavBar';
import ProductDetails from './components/pages/ProductDetails/ProductDetails';
import ProductList from './components/pages/ProductList/ProductList';
import NotFound from './components/pages/NotFound/NotFound';
import Cart from './components/pages/Cart/Cart';
import Register from './components/pages/Register/Register';
import ContactUs from './components/pages/ContactUs/ContactUs';
import { LanguageProvider } from './context/LanguageContext';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <NavBar />
        <Routes>
          <Route path='/' element={<ProductList />} />
          <Route path='/product-details/:id' element={<ProductDetails />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/register' element={<Register />} />
          <Route path='/contact-us' element={<ContactUs />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
        <ToastContainer />
      </LanguageProvider>
    </BrowserRouter>
  )
}

export default App
