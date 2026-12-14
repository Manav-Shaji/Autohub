import { useState } from "react";
import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

import AppNavbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import SortDropdown from "../components/SortDropdown";
import CarList from "../components/CarList";


function Home({ cars, favourites, onToggleFavourite, compareIds, onToggleCompare }) {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    make: "All",
    bodyType: "All",
    fuelType: "All",
    transmission: "All",
    minPrice: 0,
    maxPrice: 5000000,
    minYear: 0,
    maxMileage: 100000,
  });
  const [sortOption, setSortOption] = useState("default");

  let filteredCars = [...cars];
  if (search !== "") {
    const searchText = search.toLowerCase();
    filteredCars = filteredCars.filter(
      (car) =>
        car.make.toLowerCase().includes(searchText) ||
        car.model.toLowerCase().includes(searchText) ||
        car.location.toLowerCase().includes(searchText),
    );
  }
  if (filters.make !== "All") {
    filteredCars = filteredCars.filter((car) => car.make === filters.make);
  }
  if (filters.bodyType !== "All") {
    filteredCars = filteredCars.filter(
      (car) => car.bodyType === filters.bodyType,
    );
  }
  if (filters.fuelType !== "All") {
    filteredCars = filteredCars.filter(
      (car) => car.fuelType === filters.fuelType,
    );
  }
  if (filters.transmission !== "All") {
    filteredCars = filteredCars.filter(
      (car) => car.transmission === filters.transmission,
    );
  }
  filteredCars = filteredCars.filter(
    (car) => car.price >= Number(filters.minPrice),
  );
  filteredCars = filteredCars.filter(
    (car) => car.price <= Number(filters.maxPrice),
  );
  filteredCars = filteredCars.filter(
    (car) => car.year >= Number(filters.minYear),
  );
  filteredCars = filteredCars.filter(
    (car) => car.mileage <= Number(filters.maxMileage),
  );

  const sortedCars = [...filteredCars].sort((firstCar, secondCar) => {
    switch (sortOption) {
      case "price-asc":
        return firstCar.price - secondCar.price;

      case "price-desc":
        return secondCar.price - firstCar.price;

      case "year-asc":
        return firstCar.year - secondCar.year;

      case "year-desc":
        return secondCar.year - firstCar.year;

      case "mileage-asc":
        return firstCar.mileage - secondCar.mileage;

      case "mileage-desc":
        return secondCar.mileage - firstCar.mileage;

      default:
        return 0;
    }
  });

  const resetFilters = () => {
    setSearch("");
    setSortOption("default");
    setFilters({
      make: "All",
      bodyType: "All",
      fuelType: "All",
      transmission: "All",
      minPrice: 0,
      maxPrice: 5000000,
      minYear: 0,
      maxMileage: 100000,
    });
  };

  return (
    <>
      <AppNavbar />

      <main className="marketplace-shell">
        <Container id="cars">
          <section
            className="marketplace-hero"
            aria-labelledby="marketplace-heading">
            <div className="hero-content">
              <p className="hero-kicker">Model-specific reference photos</p>
              <h1 id="marketplace-heading">Your next car, in the right place.</h1>
              <p>
                Explore pre-owned listings across Kerala, with representative
                model photos and clear specifications.
              </p>
              <SearchBar search={search} onSearchChange={setSearch} />
            </div>
          </section>

          <div className="listing-toolbar">
            <div className="listing-heading">
              <h2>Available cars</h2>
              <p>
                Showing <strong>{sortedCars.length}</strong> of{" "}
                <strong>{cars.length}</strong> listings
              </p>
            </div>

            <div className="listing-actions">
              <Button as={Link} to="/favourites" variant="outline-danger">
                <svg
                  className="nav-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                </svg>
                Favourites ({favourites.length})
              </Button>

              <Button as={Link} to="/compare" variant="outline-primary">
                Compare ({compareIds.length}/3)
              </Button>
            </div>
          </div>

          <FilterPanel
            filters={filters}
            onFilterChange={setFilters}
            cars={cars}
            onReset={resetFilters}
          />

          <SortDropdown
            sortOption={sortOption}
            onSortChange={setSortOption}
          />

          {sortedCars.length > 0 ? (
            <CarList
              cars={sortedCars}
              favourites={favourites}
              onToggleFavourite={onToggleFavourite}
              compareIds={compareIds}
              onToggleCompare={onToggleCompare}
            />
          ) : (
            <div className="empty-state text-center">
              <h4>No cars found</h4>
              <p className="text-muted">
                Try changing your search or filters.
              </p>
              <Button variant="primary" onClick={resetFilters}>
                Reset filters
              </Button>
            </div>
          )}
        </Container>
      </main>
    </>
  );
}

export default Home;
