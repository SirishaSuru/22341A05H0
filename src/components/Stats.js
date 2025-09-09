import React, { useState } from "react";
import { getStats } from "../api";

const Stats = () => {
  const [shortcode, setShortcode] = useState("");
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const { data } = await getStats(shortcode);
      setStats(data);
    } catch (error) {
      alert("❌ Error fetching stats");
    }
  };

  return (
    <div className="p-4 border rounded shadow">
      <input
        type="text"
        placeholder="Enter shortcode"
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
        className="p-2 border rounded w-full mb-2"
      />
      <button
        onClick={fetchStats}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Get Stats
      </button>

      {stats && (
        <div className="mt-4">
          <p><b>Clicks:</b> {stats.clicks}</p>
          <p><b>Original URL:</b> {stats.originalUrl}</p>
          <p><b>Created At:</b> {stats.createdAt}</p>
          <p><b>Expiry:</b> {stats.expiry}</p>
        </div>
      )}
    </div>
  );
};

export default Stats;
