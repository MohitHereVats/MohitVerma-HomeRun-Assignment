import React from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import { CartProvider } from "./context/CartContext";
import "./App.css";

function App() {
  return (
    <CartProvider>
      <div className="App">
        <Header />
        <main>
          <ProductList />
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
