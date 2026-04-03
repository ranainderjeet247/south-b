import React from "react";
import Card from "../Card/Card";

export default function PageView() {
  const cardsData = [
    {
      id: 1,
      title: "Cricket",
      description: "Optimized for speed and efficiency.",
      type: "rectange",
      imgSrc: './assets/Images/Cricket.png',
      code: 'cri'
    },
    {
      id: 2,
      title: "Football",
      description: "Clean and visually appealing UI.",
      type: "rectange",
      imgSrc: '/assets/Images/Football.png',
      code: 'foo'
    },
    {
      id: 3,
      title: "Tennis",
      description: "Write once, use everywhere.",
      type: "rectange",
      imgSrc: '/assets/Images/Tennis.png',
      code: 'ten'
    },
    {
      id: 4,
      title: "Horse Racing",
      description: "Grow your app without worries.",
      type: "rectange",
      imgSrc: '/assets/Images/HorseRiding.png',
      code: 'hor'
    },
    {
      id: 5,
      title: "Greyhound Racing",
      description: "Grow your app without worries.",
      type: "rectange",
      imgSrc: '/assets/Images/GreyhoundRacing.png',
      code: 'gre'
    },
  ];


  return (
    <div className="page-view">
      {cardsData.map((card) => (
        <Card key={card.id} data={card} />
      ))}
    </div>
  );
}