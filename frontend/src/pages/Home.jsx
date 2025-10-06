import { useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import RepoCard from "../components/RepoCard";

export default function Home() {
  const [results, setResults] = useState([]);

  const handleSearch = async (query) => {
    const res = await axios.get(`http://127.0.0.1:8000/search?query=${query}`);
    setResults(res.data.results);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Semantic Repo Search 🔍
      </h1>
      <SearchBar onSearch={handleSearch} />
      <div className="mt-6 space-y-4">
        {results.map((r, i) => (
          <RepoCard key={i} title={r} />
        ))}
      </div>
    </div>
  );
}
