import Card from "../Card/Card";
import { SPORTS_CARDS } from "../../constants/site";

export default function PageView() {
  return (
    <div className="page-view">
      {SPORTS_CARDS.map((card) => (
        <Card key={card.id} data={card} />
      ))}
    </div>
  );
}