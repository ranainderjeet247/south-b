import React from "react";
import Button from "../Button/Button";
import './Card.css';

export default function Card({ data }) {
  return (
    <div className={`card ${data?.type && `card-${data?.type}`}`} onClick={() => 
      window.open(`https://wa.me/${919999999999}?text=${data.code}`, "_self")
    }>
      <h2>{data.title}</h2>
      <img className="card-image" src={data.imgSrc} />
    </div>
  );
}