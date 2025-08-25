"use client";
import React from "react";
import Tmdb from "@/src/api/tmdb";

const fetchTrendingSeries = async () => {
  try {
    const res = await Tmdb.get("/trending/tv/day");
    return res.data.results;
  } catch (error) {
    console.log(error);
  }
};

export default fetchTrendingSeries;
