import { useEffect, useMemo, useState } from "react";
import { DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "../../constants/site";
import { goToWhatsapp } from  '../../utils/common';
import "./Whatsapp.css";

export default function WhatsAppFloat() {
  const [isVisible, setVisible] = useState(false);
  const message = useMemo(
    () => encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE),
    [],
  );

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setVisible(true), 3000);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
      onClick={() => goToWhatsapp(WHATSAPP_NUMBER, message) }
    >
      💬
    </button>
  );
}