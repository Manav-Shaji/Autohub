import { Form, InputGroup } from "react-bootstrap";

function SearchBar({ search, onSearchChange }) {
  return (
    <div>
      <label htmlFor="car-search" className="visually-hidden">
        Search cars
      </label>
      <InputGroup className="hero-search">
        <InputGroup.Text>
          <svg
            className="hero-search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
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
