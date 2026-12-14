import { Form } from "react-bootstrap";

function SortDropdown({ sortOption, onSortChange }) {
  return (
    <div className="sort-row">
      <div className="sort-control">
        <Form.Label htmlFor="sort-cars" className="text-nowrap">Sort by</Form.Label>

        <Form.Select
          id="sort-cars"
          value={sortOption}
          onChange={(event) => onSortChange(event.target.value)}>
          <option value="default">Recommended</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="year-desc">Year: Newest First</option>
          <option value="year-asc">Year: Oldest First</option>
          <option value="mileage-asc">Mileage: Lowest First</option>
          <option value="mileage-desc">Mileage: Highest First</option>
        </Form.Select>
      </div>
    </div>
  );
}

export default SortDropdown;
