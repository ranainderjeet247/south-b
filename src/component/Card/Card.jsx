import "./Card.css";
import { WHATSAPP_NUMBER } from "../../constants/site";

export default function Card({ data }) {
  const openWhatsApp = () => {
    const encodedMessage = encodeURIComponent(data.code ?? "");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_self");
  };

  return (
    <article
      className={`card ${data?.type ? `card-${data.type}` : ""}`}
      onClick={openWhatsApp}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openWhatsApp();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${data.title} on WhatsApp`}
    >
      <h2>{data.title}</h2>
      <img className="card-image" src={data.imgSrc} alt={data.title} />
    </article>
  );
}