import React, { useEffect, useState } from "react";
import FetchMovieGenre from "@/hook/movies/fetchmoviegenre";
import Loading from "../loading";
import Card from "../card";

const ActionMovies = () => {
  const { data, error, loading } = FetchMovieGenre();
  return (
    <div className="flex w-full flex-col overflow-hidden mb-[20px]">
      <h1 className=" font-bold text-2xl  z-[1000] font-inconsolata  capitalize px-2.5">
        action movies
      </h1>
      <div className="flex  gap-2 w-full overflow-x-scroll movie py-2 px-3  h-[330px]">
        {loading
          ? Array(10)
              .fill("")
              .map((item, index) => {
                return (
                  <div
                    key={index}
                    className=" shrink-0 w-[200px] h-[250px] hover:scale-105 text-7xl shadow-md"
                  >
                    {" "}
                    <Loading />
                  </div>
                );
              })
          : data &&
            data.map((item, index) => {
              return (
                <div
                  key={index}
                  className=" shrink-0 w-[200px] h-[250px] hover:scale-105"
                >
                  <Card key={index} image={item.poster_path} id={item.id} />
                  <h1 className="  text-center font-semibold font-inconsolata text-lg w-full truncate">
                    {item.title}
                  </h1>
                </div>
              );
            })}
      </div>
    </div>
  );
};

export default ActionMovies;
