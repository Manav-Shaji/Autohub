import { Badge, Card, Col, Container, Row } from "react-bootstrap";
import { useSelector } from "react-redux";

const ROLE_CARDS = [
  { role: "user", label: "Buyers", description: "Registered car shoppers" },
  { role: "seller", label: "Dealers", description: "Car listing partners" },
  { role: "admin", label: "Admins", description: "Showroom administrators" },
];

function DealerDashboard({ cars = [] }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const accounts = useSelector((state) => state.user.accounts || []);
  const isAdmin = currentUser?.role === "admin";
  const visibleCars = isAdmin
    ? cars
    : cars.filter((car) => car.sellerEmail === currentUser?.email);

  const uniqueBrands = new Set(
    visibleCars.map((car) => car.brand).filter(Boolean),
  ).size;
  const averagePrice = visibleCars.length
    ? Math.round(
        visibleCars.reduce((sum, car) => sum + Number(car.price || 0), 0) /
          visibleCars.length,
      )
    : 0;

  return (
    <main className="admin-page" style={{ padding: "2rem" }}>
      <Container>
        <header className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <p className="section-eyebrow mb-1">Showroom operations</p>
            <h1 className="mb-1">
              {isAdmin ? "Dealer dashboard" : "Seller dashboard"}
            </h1>
            <p className="text-body-secondary mb-0">
              {isAdmin
                ? "Overview of registered accounts and car showroom inventory."
                : "Overview of car listings managed by your dealer account."}
            </p>
          </div>
          <Badge bg="light" text="dark">
            Live showroom data
          </Badge>
        </header>

        {isAdmin && (
          <Row className="g-3 mb-4">
            {ROLE_CARDS.map(({ role, label, description }) => {
              const count = accounts.filter(
                (account) => (account.role || "user") === role,
              ).length;
              return (
                <Col key={role} xs={12} md={4}>
                  <Card className="h-100">
                    <Card.Body>
                      <p className="text-body-secondary mb-1">{label}</p>
                      <strong className="fs-3 d-block mb-1">{count}</strong>
                      <small className="text-body-secondary">
                        {description}
                      </small>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        )}

        <Row className="g-3">
          <Col xs={12} md={4}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Car listings</p>
                <strong className="fs-3 d-block mb-1">
                  {visibleCars.length}
                </strong>
                <small className="text-body-secondary">
                  Vehicles visible to this account
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={4}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Brands represented</p>
                <strong className="fs-3 d-block mb-1">{uniqueBrands}</strong>
                <small className="text-body-secondary">
                  Distinct manufacturers
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={4}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Average listing price</p>
                <strong className="fs-3 d-block mb-1">
                  ${averagePrice.toLocaleString()}
                </strong>
                <small className="text-body-secondary">
                  Across active listings
                </small>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default DealerDashboard;
