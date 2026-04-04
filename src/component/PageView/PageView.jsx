import { memo } from "react";
import Card from "../Card/Card";
import { SPORTS_CARDS, INDOOR_SPORTS_CARDS } from "../../constants/site";

const PageView = () => {
  console.log('INDOOR_SPORTS_CARDS', INDOOR_SPORTS_CARDS)
  return (
    <div className="page-view">
       <div className="page-view-1">
        {SPORTS_CARDS.map((card) => (
          <Card key={card.id} data={card} />
        ))}
      </div>

      <div className="page-view-divider">
        More Games More Play
      </div>

      <div className="page-view-2">
        {INDOOR_SPORTS_CARDS.map(card => 
          <Card key={card.id} data={card} />
        )}
      </div>
    </div>
  );
}

export default memo(PageView);