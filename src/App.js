
// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { CartProvider } from './CartContext';
// import Navigation from './Nav';
// import Products from './Products';
// import CartPage from './CartPage';
// import Call from './Nova-Gadget';
// import AboutUs from './About';
// import Contact from './Contact';
// import Deal from './Deals';
// import TermCondition from './TermCondition';
// import RegisterPage from './Register';
// import ProfilePage from './Profile';
// import LoginPage from './Login';
// import ForgotPasswordPage from './ForgotPassword';


// import { AuthProvider } from './AuthContext';

// function App() {
//   return (
//     <AuthProvider>
//       <CartProvider>
//         <BrowserRouter>
//           <Navigation />
//           <Routes>
//                   <Route path="/" element={<Call />} />
//                 <Route path="/products" element={<Products />} />
//                 <Route path="/cart" element={<CartPage />} />
//                 <Route path="/deals" element={<Deal />} />
//                 <Route path="/about" element={<AboutUs />} />
//                 <Route path="/contact" element={<Contact />} />
//                 <Route path="/terms" element={<TermCondition />} />

//                 <Route path="/Login" element={<LoginPage />} />
//                 <Route path="/Register" element={<RegisterPage />} />
//                 <Route path="/ForgotPassword" element={<ForgotPasswordPage />} />
//                 <Route path="/Profile" element={<ProfilePage />} />

                 
//           </Routes>
//         </BrowserRouter>
//       </CartProvider>
//     </AuthProvider>
//   );
// }
// export default App;


import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './CartContext';
import Navigation from './Nav';
import Products from './Products';
import CartPage from './CartPage';
import Call from './Nova-Gadget';
import AboutUs from './About';
import Contact from './Contact';
import Deal from './Deals';
import TermCondition from './TermCondition';
import RegisterPage from './Register';
import ProfilePage from './Profile';
import LoginPage from './Login';
import ForgotPasswordPage from './ForgotPassword';
import { AuthProvider } from './AuthContext';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Navigation />
          <Routes>
            <Route path="/" element={<Call />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/deals" element={<Deal />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<TermCondition />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgotpassword" element={<ForgotPasswordPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;