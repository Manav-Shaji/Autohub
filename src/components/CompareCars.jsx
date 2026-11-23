import { Container, Table, Button, Alert } from "react-bootstrap";

import AppNavbar from "./Navbar";

function CompareCars({ cars, compareIds, onRemove, onClear }) {
  const selectedCars = cars.filter((car) => compareIds.includes(car.id));

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const comparisonFields = [
    {
      label: "Price",
      key: "price",
      format: formatPrice,
    },
    {
      label: "Year",
      key: "year",
    },
    {
      label: "Mileage",
      key: "mileage",
      format: (value) => `${value.toLocaleString("en-IN")} km`,
    },
    {
      label: "Fuel Type",
      key: "fuelType",
    },
    {
      label: "Transmission",
      key: "transmission",
    },
    {
      label: "Body Type",
      key: "bodyType",
    },
  ];

  return (
    <>
      <AppNavbar />

      <Container className="page-main">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h2 className="fw-bold">Compare Cars</h2>

            <p className="text-muted mb-0">
              Comparing {selectedCars.length} of 3 cars
            </p>
          </div>

          {selectedCars.length > 0 && (
            <Button className="clear-button" variant="outline-danger" onClick={onClear}>
              Clear All
            </Button>
          )}
        </div>

        {selectedCars.length === 0 ? (
          <Alert variant="info">
            No cars selected for comparison. Add cars from the listings to
            compare them.
          </Alert>
        ) : (
          <div className="table-responsive comparison-shell">
            <Table bordered hover className="align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Specifications</th>

                  {selectedCars.map((car) => (
                    <th key={car.id}>
                      {car.make} {car.model}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparisonFields.map((field) => (
                  <tr key={field.key}>
                    <th>{field.label}</th>

                    {selectedCars.map((car) => (
                      <td key={car.id}>
                        {field.format
                          ? field.format(car[field.key])
                          : car[field.key]}
                      </td>
                    ))}
                  </tr>
                ))}

                <tr>
                  <th>Action</th>

                  {selectedCars.map((car) => (
                    <td key={car.id}>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => onRemove(car.id)}>
                        Remove
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </Table>
          </div>
        )}
      </Container>
    </>
  );
}

export default CompareCars;
