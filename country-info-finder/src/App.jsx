import { useEffect, useState } from "react";
import CountryCard from "./components/countryCard";
function App() {
  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [query, setQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [sortType, setSortType] = useState("name");

  // Fetch all countries on load
  useEffect(() => {
    fetchAllCountries();
  }, []);

  // Sort countries on change
  useEffect(() => {
    const sorted = [...filtered].sort((a, b) => {
      if (sortType === "population") return b.population - a.population;
      return a.name.common.localeCompare(b.name.common);
    });
    setFiltered(sorted);
  }, [sortType]);

  const fetchAllCountries = async () => {
    try {
      const res = await fetch(
        "https://restcountries.com/v3.1/independent?status=true"
      );
      const data = await res.json();
      setCountries(data);
      setFiltered(data);
    } catch (err) {
      console.error("Failed to load countries", err);
    }
  };

  const handleSearch = (e) => {
    const input = e.target.value;
    setQuery(input);
    if (input === "") {
      setFiltered(countries);
    } else {
      const matched = countries.filter((country) =>
        country.name.common.toLowerCase().includes(input.toLowerCase())
      );
      setFiltered(matched);
    }
  };

  return (
    <div
      className={`${
        darkMode ? "bg-gray-900 text-white" : "bg-blue-50 text-black"
      } min-h-screen p-4`}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">🌍 Country Info Finder</h1>
          <div className="flex gap-2 items-center">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-2 rounded bg-indigo-600 text-white"
            >
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            value={query}
            onChange={handleSearch}
            placeholder="Search country..."
            className={`${
              darkMode ? "bg-gray-900 text-white" : "bg-blue-50 text-black"
            } p-3 rounded border w-full`}
          />
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="p-3 rounded border text-black"
          >
            <option value="name">Sort by Name</option>
            <option value="population">Sort by Population</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center mt-8">No countries found.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
