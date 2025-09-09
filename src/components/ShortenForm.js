import React, { useState } from "react";
import { createShortUrl } from "../api";

const ShortenForm = ({ onShortened }) => {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState(30);
  const [shortcode, setShortcode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await createShortUrl({
        url,
        validity,
        shortcode: shortcode || undefined,
      });
      onShortened(data);
    } catch (error) {
      alert("❌ Error creating short URL");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow">
      <input
        type="text"
        placeholder="Enter long URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
        className="p-2 border rounded w-full mb-2"
      />
      <input
        type="number"
        placeholder="Validity (minutes)"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
        className="p-2 border rounded w-full mb-2"
      />
      <input
        type="text"
        placeholder="Custom shortcode (optional)"
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
        className="p-2 border rounded w-full mb-2"
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Shorten URL
      </button>
    </form>
  );
};

export default ShortenForm;
