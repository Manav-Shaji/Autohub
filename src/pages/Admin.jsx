import { useMemo, useState } from "react";
import { Button, Container, Form, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { carAdded, carDeleted, carUpdated } from "../redux/carsSlice.js";

const fields = [
  ["make", "Make"],
  ["model", "Model"],
  ["year", "Year", "number"],
  ["price", "Price", "number"],
  ["mileage", "Mileage", "number"],
  ["fuelType", "Fuel type"],
  ["transmission", "Transmission"],
  ["bodyType", "Body type"],
  ["color", "Color"],
  ["location", "Location"],
  ["owners", "Previous owners", "number"],
  ["image", "Image URL", "url"],
];

function Admin({ cars, editingId }) {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const visibleCars = useMemo(
    () =>
      currentUser?.role === "admin"
        ? cars
        : cars.filter((car) => car.sellerEmail === currentUser?.email),
    [cars, currentUser?.email, currentUser?.role],
  );
  const [editingCar, setEditingCar] = useState(() =>
    editingId
      ? visibleCars.find((car) => String(car.id) === String(editingId)) || null
      : null,
  );
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const car = Object.fromEntries(formData.entries());
    for (const key of ["year", "price", "mileage", "owners"]) {
      car[key] = Number(car[key]);
    }
    car.isAvailable = formData.get("isAvailable") === "on";
    if (editingCar) {
      dispatch(carUpdated({ ...editingCar, ...car }));
      setMessage("Car listing updated.");
    } else {
      dispatch(
        carAdded({
          ...car,
          sellerEmail: currentUser?.email,
          imageCredit: null,
        }),
      );
      setMessage("Car listing added.");
    }
    setEditingCar(null);
    event.currentTarget.reset();
  };

  const handleDelete = (car) => {
    if (window.confirm(`Delete ${car.make} ${car.model} from the listings?`)) {
      dispatch(carDeleted(car.id));
      setMessage("Car listing deleted.");
      if (editingCar?.id === car.id) setEditingCar(null);
    }
  };

  return (
    <>
      <Container className="py-4">
        <p className="text-uppercase text-muted">AutoHub administration</p>
        <h1>Manage car listings</h1>
        <section className="border rounded-3 p-3 p-md-4 my-4">
          <h2 className="h4">{editingCar ? "Edit car" : "Add a car"}</h2>
          <Form key={editingCar?.id ?? "new-car"} onSubmit={handleSubmit}>
            <div className="row g-3">
              {fields.map(([name, label, type]) => (
                <Form.Group key={name} className="col-md-6" controlId={`car-${name}`}>
                  <Form.Label>{label}</Form.Label>
                  <Form.Control
                    name={name}
                    type={type || "text"}
                    min={type === "number" ? "0" : undefined}
                    step={name === "price" ? "1" : undefined}
                    required
                    defaultValue={editingCar?.[name] ?? ""}
                  />
                </Form.Group>
              ))}
              <Form.Group className="col-12">
                <Form.Check
                  name="isAvailable"
                  label="Available"
                  defaultChecked={editingCar?.isAvailable ?? true}
                />
              </Form.Group>
            </div>
            <div className="d-flex gap-2 mt-3">
              <Button type="submit">{editingCar ? "Save changes" : "Add car"}</Button>
              {editingCar && (
                <Button variant="outline-secondary" type="button" onClick={() => setEditingCar(null)}>
                  Cancel
                </Button>
              )}
            </div>
          </Form>
          {message && <p className="mt-3 mb-0" role="status">{message}</p>}
        </section>
        <div className="table-responsive">
          <Table bordered hover>
            <thead>
              <tr><th>Car</th><th>Year</th><th>Price</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {visibleCars.map((car) => (
                <tr key={car.id}>
                  <td>{car.make} {car.model}</td>
                  <td>{car.year}</td>
                  <td>₹{car.price.toLocaleString("en-IN")}</td>
                  <td className="d-flex gap-2">
                    <Button size="sm" variant="outline-primary" onClick={() => setEditingCar(car)}>Edit</Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(car)}>Delete</Button>
                  </td>
                </tr>
              ))}
              {visibleCars.length === 0 && <tr><td colSpan={4}>No car listings yet.</td></tr>}
            </tbody>
          </Table>
        </div>
      </Container>
    </>
  );
}

export default Admin;
