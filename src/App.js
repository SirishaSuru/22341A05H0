import React, { useState } from "react";
import ShortenForm from "./components/ShortenForm";

function App() {
  const [shortUrl, setShortUrl] = useState(null);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">URL Shortener</h1>
      <ShortenForm onShortened={(data) => setShortUrl(data)} />

      {shortUrl && (
        <div className="mt-4 p-4 border rounded bg-green-100">
          ✅ Shortened URL:{" "}
          <a
            href={shortUrl.shortLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline"
          >
            {shortUrl.shortLink}
          </a>
          <p>Expiry: {shortUrl.expiry}</p>
        </div>
      )}
    </div>
  );
}

export default App;
