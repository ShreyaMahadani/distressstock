import { useState, useMemo } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import PropertyCard from "./components/PropertyCard";
import { properties } from "./data/properties";
import "./App.css";

const SORT_OPTIONS = ["Newest", "Price: Low to High", "Price: High to Low", "Biggest Discount"];

export default function App() {
  const [filters, setFilters] = useState({ bedrooms: [], types: [], project: "" });
  const [sort, setSort] = useState("Newest");
  const [sortOpen, setSortOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...properties];

    if (filters.project) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(filters.project.toLowerCase()) ||
        p.developer.toLowerCase().includes(filters.project.toLowerCase())
      );
    }

    if (filters.bedrooms.length > 0) {
      result = result.filter((p) => {
        const br = p.bedrooms?.replace("-BR", "").trim();
        return filters.bedrooms.some((f) => {
          if (f === "STUDIO") return p.bedrooms === "STUDIO";
          if (f === "5+") return parseInt(br) >= 5;
          return br === f;
        });
      });
    }

    if (filters.types.length > 0) {
      result = result.filter((p) =>
        filters.types.some((t) => p.type.toLowerCase().includes(t.toLowerCase()))
      );
    }

    if (sort === "Price: Low to High") {
      result.sort((a, b) => parsePrice(a.sellingPrice) - parsePrice(b.sellingPrice));
    } else if (sort === "Price: High to Low") {
      result.sort((a, b) => parsePrice(b.sellingPrice) - parsePrice(a.sellingPrice));
    }

    return result;
  }, [filters, sort]);

  return (
    <div className="app">
      <Navbar />
      <div className="main-layout">
        <Sidebar filters={filters} onFiltersChange={setFilters} />
        <main className="content">
          <div className="content-header">
            <span className="unit-count">{filtered.length} units</span>
            <div className="sort-dropdown">
              <button className="sort-btn" onClick={() => setSortOpen((o) => !o)}>
                {sort}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {sortOpen && (
                <div className="sort-menu">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      className={`sort-option ${sort === opt ? "sort-option-active" : ""}`}
                      onClick={() => { setSort(opt); setSortOpen(false); }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="property-grid">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

function parsePrice(str) {
  return parseInt(str.replace(/[^0-9]/g, "")) || 0;
}
