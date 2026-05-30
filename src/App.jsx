import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Content from './Content';
import Footer from './Footer';
import './App.css';

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <div className="main-layout">
      <Sidebar />
      <Content />
      </div>
      <Footer />
      </div>
  );
}
