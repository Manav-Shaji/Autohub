import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Badge, Button } from "react-bootstrap";
import { ChevronLeft, Heart } from "lucide-react";
import AppNavbar from "../components/Navbar";
import { CarImage, ImageAttribution } from "../components/CarCard";

function CarDetails({
  cars,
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

  const carName = `${car.make} ${car.model}`;
  const isFavourite = favourites.includes(car.id);
  const isCompared = compareIds.includes(car.id);
  const compareIsFull = compareIds.length >= 3;
  let compareAriaLabel = `Add ${carName} to compare`;
  if (isCompared) {
    compareAriaLabel = `Remove ${carName} from compare`;
  } else if (compareIsFull) {
    compareAriaLabel = "Compare limit reached: three cars maximum";
  }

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
              <ChevronLeft className="nav-icon" aria-hidden="true" />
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
                  <h2 className="detail-price">
                    ₹{car.price.toLocaleString("en-IN")}
                  </h2>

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
                      <Heart
                        className="nav-icon"
                        fill={isFavourite ? "currentColor" : "none"}
                        aria-hidden="true"
                      />
                      {isFavourite ? "Saved" : "Save"}
                    </Button>

                    <Button
                      variant={isCompared ? "success" : "outline-primary"}
                      onClick={() => onToggleCompare(car.id)}
                      disabled={!isCompared && compareIsFull}
                      aria-label={compareAriaLabel}>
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
