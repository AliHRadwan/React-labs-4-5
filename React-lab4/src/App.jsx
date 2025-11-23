import { BrowserRouter, Routes, Route } from 'react-router';
import NavBar from './components/NavBar/NavBar';
import ProductDetails from './components/pages/ProductDetails/ProductDetails';
import ProductList from './components/pages/ProductList/ProductList';
import NotFound from './components/pages/NotFound/NotFound';
import Cart from './components/pages/Cart/Cart';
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
          <Route path='*' element={<NotFound />} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  )
}

export default App
