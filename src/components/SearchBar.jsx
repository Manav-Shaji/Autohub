import { Form, InputGroup } from "react-bootstrap";
import { Search } from "lucide-react";

function SearchBar({ search, onSearchChange }) {
  return (
    <div>
      <label htmlFor="car-search" className="visually-hidden">
        Search cars
      </label>
      <InputGroup className="hero-search">
        <InputGroup.Text>
          <Search className="hero-search-icon" aria-hidden="true" />
        </InputGroup.Text>

        <Form.Control
          id="car-search"
          type="search"
          placeholder="Search make, model or location..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </InputGroup>
    </div>
  );
}

export default SearchBar;
