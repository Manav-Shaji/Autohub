import { Row, Col } from "react-bootstrap";
import CarCard from "./CarCard";

function CarList({
  cars,
  favourites = [],
  onToggleFavourite,
  compareIds = [],
  onToggleCompare,
}) {
  return (
    <Row className="g-4">
      {cars.map((car) => (
        <Col key={car.id} xs={12} sm={6} lg={4} xl={3}>
          <CarCard
            car={car}
            isFavourite={favourites.includes(car.id)}
            onToggleFavourite={onToggleFavourite}
            isCompared={compareIds.includes(car.id)}
            onToggleCompare={onToggleCompare}
            compareIdsFull={compareIds.length >= 3}
          />
        </Col>
      ))}
    </Row>
  );
}

export default CarList;
