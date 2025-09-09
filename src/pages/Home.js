import React, { useState } from "react";
import ShortenForm from "../components/ShortenForm";
import ShortenedLink from "../components/ShortenedLink";

const Home = () => {
  const [link, setLink] = useState(null);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">URL Shortener</h1>
      <ShortenForm onShortened={setLink} />
      <ShortenedLink link={link} />
    </div>
  );
};

export default Home;
