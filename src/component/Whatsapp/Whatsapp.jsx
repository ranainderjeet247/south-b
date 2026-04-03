import React, {useState, useEffect} from 'react';
import './Whatsapp.css';

export default function WhatsAppFloat() {
  const [isVisible, setVisible] = useState(false);

    const phoneNumber = "919999999999";
    const message = encodeURIComponent("Hi, I want ID");
  
    useEffect(() => {
      setTimeout(() => setVisible(true), 3000);
    }, []);

    if (isVisible) {
      return (
        <div
          className="whatsapp-float"
          onClick={() =>
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_self")
          }
        >
          💬
        </div>
      );
    }
    return <></>;
  }