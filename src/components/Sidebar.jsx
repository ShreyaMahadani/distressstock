import { useState } from "react";
import { Search } from "lucide-react";
import { bedroomOptions, typeOptions } from "../data/properties";

export default function Sidebar({ filters, onFiltersChange }) {
  const [projectSearch, setProjectSearch] = useState("");

  const toggleBedroom = (br) => {
    const current = filters.bedrooms;
    const updated = current.includes(br)
      ? current.filter((b) => b !== br)
      : [...current, br];
    onFiltersChange({ ...filters, bedrooms: updated });
  };

  const toggleType = (type) => {
    const current = filters.types;
    const updated = current.includes(type)
      ? current.filter((t) => t !== type)
      : [...current, type];
    onFiltersChange({ ...filters, types: updated });
  };

  const handleProjectSearch = (e) => {
    setProjectSearch(e.target.value);
    onFiltersChange({ ...filters, project: e.target.value });
  };

  return (
    <aside className="sidebar">
      <h2 className="filters-title">Filters</h2>

      <div className="filter-section">
        <label className="filter-label">SEARCH BY PROJECT</label>
        <div className="search-input-wrap">
          <Search size={14} className="search-icon" />
          <input
            type="text"
            placeholder="Project name..."
            value={projectSearch}
            onChange={handleProjectSearch}
            className="search-input"
          />
        </div>
      </div>

      <div className="filter-section">
        <label className="filter-label">BEDROOMS</label>
        <div className="chip-group">
          {bedroomOptions.map((br) => (
            <button
              key={br}
              className={`chip ${filters.bedrooms.includes(br) ? "chip-active" : ""}`}
              onClick={() => toggleBedroom(br)}
            >
              {br}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label className="filter-label">TYPE</label>
        <div className="chip-group">
          {typeOptions.map((type) => (
            <button
              key={type}
              className={`chip ${filters.types.includes(type) ? "chip-active" : ""}`}
              onClick={() => toggleType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
