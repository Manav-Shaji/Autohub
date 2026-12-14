import { Form, Row, Col } from "react-bootstrap";

function FilterPanel({ filters, onFilterChange, cars, onReset }) {
  const makes = [...new Set(cars.map((car) => car.make))];
  const bodyTypes = [...new Set(cars.map((car) => car.bodyType))];

  const handleChange = (event) => {
    const { name, value } = event.target;

    onFilterChange({
      ...filters,
      [name]: value,
    });
  };

  return (
    <section className="filter-panel" aria-labelledby="filter-heading">
      <div className="filter-panel-header">
        <h2 id="filter-heading">Filter cars</h2>
        <button type="button" className="filter-reset" onClick={onReset}>Reset all</button>
      </div>

      <Row className="g-3">
        <Col md={3}>
          <Form.Label>Make</Form.Label>
          <Form.Select name="make" value={filters.make} onChange={handleChange}>
            <option value="All">All Makes</option>
            {makes.map((make) => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col md={3}>
          <Form.Label>Body Type</Form.Label>
          <Form.Select
            name="bodyType"
            value={filters.bodyType}
            onChange={handleChange}>
            <option value="All">All Body Types</option>
            {bodyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col md={3}>
          <Form.Label>Fuel Type</Form.Label>
          <Form.Select
            name="fuelType"
            value={filters.fuelType}
            onChange={handleChange}>
            <option value="All">All Fuel Types</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
          </Form.Select>
        </Col>

        <Col md={3}>
          <Form.Label>Transmission</Form.Label>
          <Form.Select
            name="transmission"
            value={filters.transmission}
            onChange={handleChange}>
            <option value="All">All Transmissions</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
          </Form.Select>
        </Col>

        <Col md={4}>
          <Form.Label>Minimum Price (₹)</Form.Label>
          <Form.Control
            type="number"
            name="minPrice"
            min="0"
            value={filters.minPrice}
            onChange={handleChange}
          />
        </Col>

        <Col md={4}>
          <Form.Label>Maximum Price (₹)</Form.Label>
          <Form.Control
            type="number"
            name="maxPrice"
            min="0"
            value={filters.maxPrice}
            onChange={handleChange}
          />
        </Col>

        <Col md={4}>
          <Form.Label>Minimum Year</Form.Label>
          <Form.Select
            name="minYear"
            value={filters.minYear}
            onChange={handleChange}>
            <option value="0">All Years</option>
            {[...new Set(cars.map((car) => car.year))]
              .sort((a, b) => b - a)
              .map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
          </Form.Select>
        </Col>

        <Col md={6}>
          <Form.Label>
            Maximum Mileage:{" "}
            {Number(filters.maxMileage).toLocaleString("en-IN")} km
          </Form.Label>

          <Form.Range
            name="maxMileage"
            min="0"
            max="100000"
            step="1000"
            value={filters.maxMileage}
            onChange={handleChange}
          />
        </Col>
      </Row>
    </section>
  );
}

export default FilterPanel;
