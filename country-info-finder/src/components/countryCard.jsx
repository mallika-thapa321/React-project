import React from "react";

export default function CountryCard({ country }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-2xl transition duration-300 ease-in-out overflow-hidden border border-gray-200 dark:border-gray-700">
      <div className="bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 dark:from-gray-700 dark:via-gray-800 dark:to-gray-700 p-4 flex justify-center items-center">
        <img
          src={country.flags.svg}
          alt={country.name.common}
          className="w-28 h-20 object-contain rounded-md shadow"
        />
      </div>

      <div className="p-4 space-y-2">
        <h2 className="text-xl font-bold text-center text-indigo-700 dark:text-indigo-300">
          {country.name.common}
        </h2>

        <div className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
          <p>
            <span className="font-semibold">🌍 Region:</span> {country.region}
          </p>
          <p>
            <span className="font-semibold">🏛️ Capital:</span>{" "}
            {country.capital?.[0] || "N/A"}
          </p>
          <p>
            <span className="font-semibold">👥 Population:</span>{" "}
            {country.population.toLocaleString()}
          </p>
          <p>
            <span className="font-semibold">🕒 Timezones:</span>{" "}
            {country.timezones?.[0]}
          </p>
          <p>
            <span className="font-semibold">💱 Currency:</span>{" "}
            {country.currencies
              ? Object.values(country.currencies)
                  .map((c) => `${c.name} (${c.symbol})`)
                  .join(", ")
              : "N/A"}
          </p>
          <p>
            <span className="font-semibold">🗣️ Languages:</span>{" "}
            {country.languages
              ? Object.values(country.languages).join(", ")
              : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
}
