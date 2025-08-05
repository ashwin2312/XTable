import React, { useState } from "react";

const tableData = [
  { date: "2022-09-01", views: 100, article: "Article 1" },

  { date: "2023-09-01", views: 100, article: "Article 1" },

  { date: "2023-09-02", views: 150, article: "Article 2" },

  { date: "2023-09-02", views: 120, article: "Article 3" },

  { date: "2020-09-03", views: 200, article: "Article 4" },
];
export default function App() {
  const [table, setTable] = useState(tableData);
  console.log("data::", table);

  const handleDateSort = () => {
    const sortedDate = table.sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
    setTable([...sortedDate]);
  };

  const handleViewsSort = () => {
    const sortedViews = table.sort((a, b) => a.views - b.views);
    setTable([...sortedViews]);
  };

  return (
    <div>
      <h1>Date and Views Table</h1>
      <button onClick={handleDateSort}>Sort by Date</button>
      <button onClick={handleViewsSort}>Sort by Views</button>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {table.map((val, idx) => (
            <tr key={idx}>
              <td>{val.date}</td>
              <td>{val.views}</td>
              <td>{val.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
