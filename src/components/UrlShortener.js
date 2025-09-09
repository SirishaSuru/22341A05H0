import React, { useState } from "react";
import api from "./api"; // axios instance

function UrlShortener() {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState(30);
  const [shortcode, setShortcode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/shorturls", {
        url,
        validity,
        shortcode
      });

      alert(`✅ Short URL created: ${response.data.shortLink}`);
    } catch (error) {
      console.error("Error creating short URL:", error);
      alert("❌ Error creating short URL");   // 👈 this is what you saw
    }
  };

  return (
    <div>
      <h2>URL Shortener</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL"
          required
        />
        <input
          type="number"
          value={validity}
          onChange={(e) => setValidity(e.target.value)}
          placeholder="Validity (mins)"
        />
        <input
          type="text"
          value={shortcode}
          onChange={(e) => setShortcode(e.target.value)}
          placeholder="Custom shortcode"
        />
        <button type="submit">Shorten URL</button>
      </form>
    </div>
  );
}

export default UrlShortener;
