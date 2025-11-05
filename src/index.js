import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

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
  const style = {};
  return (
    <header className="header">
      <h1 style={style}>VJK Pizzas Co.</h1>
    </header>
  );
}

function Menu() {
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      {pizzaData.length > 0 ? (
        <>
          <p>
            Authentic Italian Cuisine, 6 creative dishes to chose from. ALl from
            our store even, All Organic, All delicious
          </p>
          <ul className="pizzas">
            {pizzaData.map((pizza) => (
              <Pizza pizzaObj={pizza} key={pizza.name} />
            ))}
            ;
          </ul>
        </>
      ) : (
        <p> We are currently working on our menu, please come back later</p>
      )}
      {/* <Pizza
        name="Pizza Spinoci"
        imageUrl="/images/spinaci.jpg"
        ingredient="Tomato, mozarella, spinach, and ricotta cheese"
        price={10}
      /> */}
    </main>
  );
}

function Footer() {
  const currentHour = new Date().getHours();
  const openHour = 17;
  const closedHour = 22;
  const isOpen = currentHour >= openHour && currentHour <= closedHour;

  // if (currentHour >= openHour && currentHour <= closedHour)
  //   alert("We are currently open!");
  // else alert("We are currently Closed");

  return (
    <footer className="footer">
      {isOpen ? (
        <Order closedHour={closedHour} />
      ) : (
        <p>
          We are happy to welcome you between {openHour}.00 & {closedHour}.00
        </p>
      )}
    </footer>
  );
}

function Order(props) {
  return (
    <div className="order">
      <p>
        We are open until {props.closedHour}.00 .Please visiit us or order
        online
      </p>
      <button className="btn">Order Now</button>
    </div>
  );
}

function Pizza(props) {
  console.log(props);
  const pizzaSoldOut = props.pizzaObj.soldOut;
  return (
    <li className={`pizza ${pizzaSoldOut ? "sold-out" : ""}`}>
      <img src={props.pizzaObj.photoName} alt={props.pizzaObj.name} />
      <div>
        <h3>{props.pizzaObj.name}</h3>
        <p>{props.pizzaObj.ingredients}</p>
        <span>{props.pizzaObj.price}</span>
      </div>
    </li>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);
