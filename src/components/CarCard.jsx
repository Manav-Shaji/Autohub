import { useState } from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";

export function CarImage({ car, className }) {
  const [failedImage, setFailedImage] = useState(null);
  const carName = `${car.make} ${car.model}`;

  if (failedImage === car.image) {
    return (
      <div
        className={`${className} car-image-fallback`}
        role="img"
        aria-label={`${carName} reference photo unavailable`}>
        <span>{carName}</span>
        <small>Reference photo unavailable</small>
      </div>
    );
  }

  return (
    <img
      src={car.image}
      alt={`${carName} reference photo`}
      className={className}
      loading="lazy"
      onError={() => setFailedImage(car.image)}
    />
  );
}

export function ImageAttribution({ credit }) {
  if (!credit) return null;

  return (
    <div className="image-attribution">
      <span>Representative photo</span>
      <span aria-hidden="true">·</span>
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`View image source: ${credit.title}`}>
        {credit.author}
      </a>
      <span aria-hidden="true">·</span>
      {credit.licenseUrl ? (
        <a href={credit.licenseUrl} target="_blank" rel="noreferrer">
          {credit.license}
        </a>
      ) : (
        <span>{credit.license}</span>
      )}
    </div>
  );
}

function CarCard({
  car,
  isFavourite,
  onToggleFavourite,
  isCompared,
  onToggleCompare,
  compareIdsFull,
}) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="h-100 shadow-sm car-card">
      <div className="car-image-wrap">
        <CarImage car={car} className="car-image" />
        {car.isAvailable && <span className="availability-badge">Available</span>}
      </div>
      <ImageAttribution credit={car.imageCredit} />

      <Card.Body>
        <div className="card-meta">
          {car.fuelType === "Electric" && (
            <Badge bg="success">Electric</Badge>
          )}

          {car.owners === 1 && <Badge bg="info">Single Owner</Badge>}
        </div>

        <h3 className="car-title">
          {car.make} {car.model}
        </h3>

        <p className="car-price">{formatPrice(car.price)}</p>

        <p className="car-spec">
          {car.year} · {car.mileage.toLocaleString("en-IN")} km
          <br />
          {car.fuelType} · {car.transmission}
          <br />
          {car.location}
        </p>

        <div className="card-actions">
          <Button
            as={Link}
            to={`/car/${car.id}`}
            variant="dark"
            className="card-action-button">
            View Details
          </Button>

          <Button
            variant={isFavourite ? "danger" : "outline-danger"}
            className="card-action-button card-favourite"
            onClick={() => onToggleFavourite(car.id)}
            aria-label={
              isFavourite ? "Remove from favourites" : "Add to favourites"
            }>
            <svg
              viewBox="0 0 24 24"
              fill={isFavourite ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>
          </Button>
        </div>

        <Button
          variant={isCompared ? "success" : "outline-primary"}
          className="compare-button"
          onClick={() => onToggleCompare(car.id)}
          disabled={!isCompared && compareIdsFull}>
          {isCompared ? "✓ Added to Compare" : "Compare"}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default CarCard;
