"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function useFetchPopularMovies() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      try {
        const res = await axios.get("/api/movie/genre", {
          params: {
            id: id,
          },
        });
        if (!ignore) setData(res.data.results);
      } catch (error) {
        if (!ignore) setError(error);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchData();
    return () => {
      ignore = true;
    };
  }, []);

  return { data, loading, error };
}
