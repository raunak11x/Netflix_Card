import React from "react";
import  Card  from "./components/card.jsx";
import "./components/Netflix.css";

export const Netflix = () => {
  return (<section className="container">
    <h1 className="Card-heading">List of best Netflix series</h1>
    <Card />
  </section>
  )
}