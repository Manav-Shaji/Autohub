import { Container } from "react-bootstrap";

import AppNavbar from "../components/Navbar";
import CarList from "../components/CarList";

function Favourites({
  cars,
  favourites,
  onToggleFavourite,
  compareIds,
  onToggleCompare,
}) {
  const favouriteCars = cars.filter((car) => favourites.includes(car.id));

  return (
    <>
      <AppNavbar />

      <Container className="page-main">
        <h1 className="fw-bold mb-2">My Favourites</h1>

        <p className="text-muted mb-4">{favouriteCars.length} favourite cars</p>

        {favouriteCars.length > 0 ? (
          <CarList
            cars={favouriteCars}
            favourites={favourites}
            onToggleFavourite={onToggleFavourite}
            compareIds={compareIds}
            onToggleCompare={onToggleCompare}
          />
        ) : (
          <div className="text-center py-5">
            <h4>No Favourite Cars Yet</h4>

            <p className="text-muted">
              Add cars to your favourites to see them here.
            </p>
          </div>
        )}
      </Container>
    </>
  );
}

export default Favourites;
