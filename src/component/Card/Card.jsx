import { WHATSAPP_NUMBER } from "../../constants/site";
import { goToWhatsapp } from "../../utils/common";
import { useInView } from "../../hooks/useInViewHooks";
import "./Card.css";

export default function Card({ data }) {
  const [cardRef, isVisible] = useInView();

  const openWhatsApp = () => {
    const encodedMessage = encodeURIComponent(data.code ?? "");
    goToWhatsapp(WHATSAPP_NUMBER, encodedMessage);
  };

  return (
    <article
      ref={cardRef}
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
      <div className="card__media">
        {isVisible ? (
          <img className="card-image" src={data.imgSrc} alt={data.title} />
        ) : (
          <div className="card-image placeholder" />
        )}

        <div className="card__overlay" aria-hidden="true">
          <h2 className="card__title">{data.title}</h2>
        </div>
      </div>
    </article>
  );
}