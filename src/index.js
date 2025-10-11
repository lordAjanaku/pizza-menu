import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { pizzaData } from "./data.js";

console.log("pizza data");
console.log(pizzaData);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Fast React pizza co.</h1>
    </header>
  );
}

function Menu() {
  const totalPizzaAvailable = pizzaData.length;

  return (
    <main className="menu">
      <h2>our menu</h2>
      <p>Authentic Italian Cuisine. 6 creative dishes to choose from. All from our stone oven, organic and finger licking delicious</p>

      {totalPizzaAvailable > 0 ? (
        <div className="pizzas">
          {pizzaData.map((pizza) => (
            <Pizza key={pizza.name} {...pizza} />
          ))}
        </div>
      ) : (
        <p className="no-pizza">We're still working on our menu. Please come back later!</p>
      )}
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="order">
        <p>We are happy to welcome you between 12:00 and 22:00</p>
        <button className="btn">Order now</button>
      </div>
    </footer>
  );
}

function Pizza({ name, photoName, ingredients, price, soldOut }) {
  return (
    <div className={`pizza ${soldOut ? "sold-out" : ""}`}>
      <img src={photoName} alt={name} />
      <div>
        <h3>{name}</h3>
        <p>
          <span style={{ fontWeight: 700 }}>Ingredients:</span> {ingredients}
        </p>
        <span>{soldOut ? "SOLD OUT" : `$${price}`}</span>
      </div>
    </div>
  );
}
