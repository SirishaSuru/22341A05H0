import React from "react";

const ShortenedLink = ({ link }) => {
  if (!link) return null;
  return (
    <div className="mt-4 p-3 border rounded shadow">
      <p>
        <b>Shortened URL:</b>{" "}
        <a href={link.shortLink} target="_blank" rel="noreferrer">
          {link.shortLink}
        </a>
      </p>
      <p><b>Expiry:</b> {link.expiry}</p>
    </div>
  );
};

export default ShortenedLink;
