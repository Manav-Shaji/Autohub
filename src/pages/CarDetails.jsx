import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Badge, Button } from "react-bootstrap";

import AppNavbar from "../components/Navbar";
import { CarImage, ImageAttribution } from "../components/CarCard";
import cars from "../data/cars";

function CarDetails({
  favourites = [],
  onToggleFavourite = () => {},
  compareIds = [],
  onToggleCompare = () => {},
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((item) => item.id === Number(id));

  if (!car) {
    return (
      <>
        <AppNavbar />
        <main>
          <Container className="details-main text-center">
            <h1>Car Not Found</h1>
            <Button onClick={() => navigate("/")}>Back to Home</Button>
          </Container>
        </main>
      </>
    );
  }

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  const carName = `${car.make} ${car.model}`;
  const isFavourite = favourites.includes(car.id);
  const isCompared = compareIds.includes(car.id);
  const compareIsFull = compareIds.length >= 3;

  return (
    <>
      <AppNavbar />
      <main className="details-main">
        <Container>
          <nav className="detail-breadcrumb" aria-label="Breadcrumb">
            <Button
              variant="outline-dark"
              className="detail-back"
              onClick={() => navigate("/")}>
              <svg
                className="nav-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
              Back to listings
            </Button>
          </nav>

          <Row className="g-4 align-items-start">
            <Col lg={7}>
              <Card className="detail-image-card">
                <div className="detail-image-wrap">
                  {car.isAvailable && (
                    <span className="detail-availability">Available</span>
                  )}
                  <CarImage car={car} className="detail-image" />
                </div>
                <ImageAttribution credit={car.imageCredit} />
              </Card>

              <Card className="detail-overview-card mt-4">
                <Card.Body>
                  <h2>Vehicle overview</h2>
                  <p>
                    A {car.year} {car.make} {car.model} finished in {car.color},
                    located in {car.location}. This {car.bodyType.toLowerCase()}{" "}
                    is powered by a {car.fuelType.toLowerCase()} engine and uses
                    a {car.transmission.toLowerCase()} transmission.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={5}>
              <Card className="detail-summary-card">
                <Card.Body>
                  <p className="detail-kicker">
                    {car.year} {car.bodyType}
                  </p>
                  <h1>{carName}</h1>
                  <h2 className="detail-price">{formatPrice(car.price)}</h2>

                  <div className="detail-badges">
                    {car.fuelType === "Electric" && (
                      <Badge bg="success">Electric</Badge>
                    )}
                    {car.owners === 1 && <Badge bg="info">Single Owner</Badge>}
                    <Badge bg={car.isAvailable ? "success" : "danger"}>
                      {car.isAvailable ? "Available" : "Unavailable"}
                    </Badge>
                  </div>

                  <dl className="detail-highlight-grid">
                    <div>
                      <dt>Year</dt>
                      <dd>{car.year}</dd>
                    </div>
                    <div>
                      <dt>Mileage</dt>
                      <dd>{car.mileage.toLocaleString("en-IN")} km</dd>
                    </div>
                    <div>
                      <dt>Fuel</dt>
                      <dd>{car.fuelType}</dd>
                    </div>
                    <div>
                      <dt>Transmission</dt>
                      <dd>{car.transmission}</dd>
                    </div>
                  </dl>

                  <div className="detail-actions">
                    <Button
                      variant={isFavourite ? "danger" : "outline-danger"}
                      onClick={() => onToggleFavourite(car.id)}
                      aria-label={
                        isFavourite
                          ? `Remove ${carName} from favourites`
                          : `Add ${carName} to favourites`
                      }>
                      <svg
                        className="nav-icon"
                        viewBox="0 0 24 24"
                        fill={isFavourite ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true">
                        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                      </svg>
                      {isFavourite ? "Saved" : "Save"}
                    </Button>

                    <Button
                      variant={isCompared ? "success" : "outline-primary"}
                      onClick={() => onToggleCompare(car.id)}
                      disabled={!isCompared && compareIsFull}
                      aria-label={
                        compareIsFull && !isCompared
                          ? "Compare limit reached: three cars maximum"
                          : isCompared
                          ? `Remove ${carName} from compare`
                          : `Add ${carName} to compare`
                      }>
                      {isCompared ? "Added to Compare" : "Compare"}
                    </Button>
                  </div>
                </Card.Body>
              </Card>

              <Card className="detail-spec-card mt-4">
                <Card.Body>
                  <h2>Car specifications</h2>
                  <dl className="detail-spec-grid">
                    <div>
                      <dt>Body type</dt>
                      <dd>{car.bodyType}</dd>
                    </div>
                    <div>
                      <dt>Color</dt>
                      <dd>{car.color}</dd>
                    </div>
                    <div>
                      <dt>Previous owners</dt>
                      <dd>{car.owners}</dd>
                    </div>
                    <div>
                      <dt>Location</dt>
                      <dd>{car.location}</dd>
                    </div>
                  </dl>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>
    </>
  );
}

export default CarDetails;
