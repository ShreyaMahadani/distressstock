import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const icons = {
  developer: "🏢",
  location: "🌍",
  type: "🔑",
  bedrooms: "🛏",
  size: "📐",
  floor: "🏗",
  view: "🎨",
  amenity: "🏊",
  handover: "📋",
  opDld: "🔥",
  sellingPrice: "💎",
  discount: "💸",
};

export default function PropertyCard({ property }) {
  const [currentImg, setCurrentImg] = useState(0);
  const images = property.images || [];

  const prev = (e) => {
    e.stopPropagation();
    setCurrentImg((i) => (i === 0 ? images.length - 1 : i - 1));
  };
  const next = (e) => {
    e.stopPropagation();
    setCurrentImg((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="property-card">
      {/* Image Carousel */}
      <div className="card-image-wrap">
        {images.length > 0 && (
          <img
            src={images[currentImg]}
            alt={property.title}
            className="card-image"
          />
        )}
        {images.length > 1 && (
          <>
            <button className="carousel-btn carousel-btn-left" onClick={prev}>
              <ChevronLeft size={16} />
            </button>
            <button className="carousel-btn carousel-btn-right" onClick={next}>
              <ChevronRight size={16} />
            </button>
            <div className="carousel-dots">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  className={`dot ${idx === currentImg ? "dot-active" : ""}`}
                  onClick={(e) => { e.stopPropagation(); setCurrentImg(idx); }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="card-body">
        {property.discountPct && (
          <div className="discount-badge">{property.discountPct}</div>
        )}

        <h3 className="card-title">{property.title}</h3>

        <div className="card-details">
          <div className="detail-row">
            <span className="detail-icon">{icons.developer}</span>
            <span>{property.developer}</span>
          </div>
          <div className="detail-row">
            <span className="detail-icon">{icons.location}</span>
            <span>{property.location}</span>
          </div>
          <div className="detail-row">
            <span className="detail-icon">{icons.type}</span>
            <span>{property.type}</span>
          </div>
          <div className="detail-row">
            <span className="detail-icon">{icons.bedrooms}</span>
            <span>{property.bedrooms}</span>
          </div>
          {property.size && (
            <div className="detail-row">
              <span className="detail-icon">{icons.size}</span>
              <span>{property.size}</span>
            </div>
          )}
          {property.plotSize && (
            <div className="detail-row">
              <span className="detail-icon">{icons.size}</span>
              <span>{property.plotSize}</span>
            </div>
          )}
          {property.buaSize && (
            <div className="detail-row">
              <span className="detail-icon">🏠</span>
              <span>{property.buaSize}</span>
            </div>
          )}
          {property.floor && (
            <div className="detail-row">
              <span className="detail-icon">{icons.floor}</span>
              <span>{property.floor}</span>
            </div>
          )}
          {property.view && (
            <div className="detail-row">
              <span className="detail-icon">{icons.view}</span>
              <span>{property.view}</span>
            </div>
          )}
          {property.amenities?.map((a) => (
            <div className="detail-row" key={a}>
              <span className="detail-icon">🏖</span>
              <span>{a}</span>
            </div>
          ))}
          {property.unitType && (
            <div className="detail-row">
              <span className="detail-icon">📌</span>
              <span>{property.unitType}</span>
            </div>
          )}
          {property.handover && (
            <div className="detail-row">
              <span className="detail-icon">{icons.handover}</span>
              <span>Handover – {property.handover}</span>
            </div>
          )}
        </div>

        <div className="card-pricing">
          <div className="price-row">
            <span className="price-icon">🔥</span>
            <span className="op-price">OP+DLD: {property.opDld}</span>
          </div>
          <div className="price-row">
            <span className="price-icon">💎</span>
            <span className="selling-price">SELLING PRICE: {property.sellingPrice}</span>
          </div>
          {property.paymentPlan && (
            <div className="price-row">
              <span className="price-icon">📋</span>
              <span className="payment-plan">{property.paymentPlan}</span>
            </div>
          )}
          {property.discount && (
            <div className="price-row">
              <span className="price-icon">💸</span>
              <span className="discount-text">Discount: {property.discount}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
