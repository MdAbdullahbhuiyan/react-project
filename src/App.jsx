import React from 'react';
import TopHeader from './Component/Shared/Header/TopHeader';
import Header from './Component/Shared/Header/Header';
import Home from './Page/Home/Home';
import Footer from './Component/Shared/Footer';
import Blogs from './Page/HomeComponent/Blogs';

const App = () => {
  return (
    <div>
      <TopHeader></TopHeader>
      <Header></Header>
      <Home></Home>
      <Footer></Footer>
      
    </div>
  );
};

export default App;