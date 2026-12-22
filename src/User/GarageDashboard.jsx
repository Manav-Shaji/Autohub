import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function GarageDashboard() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const userKey = currentUser?.email || "guest";
  const favourites = useSelector(
    (state) => state.user.favoritesByUser?.[userKey] || [],
  );
  const compareIds = useSelector(
    (state) => state.user.compareByUser?.[userKey] || [],
  );

  return (
    <main className="account-page" style={{ padding: "2rem" }}>
      <Container>
        <header className="mb-4">
          <p className="section-eyebrow mb-1">My garage</p>
          <h1>Welcome back, {currentUser?.name || currentUser?.email}</h1>
        </header>

        <Row className="g-3 mb-4">
          <Col xs={12} md={6}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Saved favourite cars</p>
                <strong className="fs-3 d-block mb-3">
                  {favourites.length}
                </strong>
                <Button as={Link} to="/favourites" variant="outline-primary">
                  View favourites
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">
                  Cars queued for comparison
                </p>
                <strong className="fs-3 d-block mb-3">
                  {compareIds.length} / 3
                </strong>
                <Button as={Link} to="/compare" variant="outline-primary">
                  Compare cars
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default GarageDashboard;
