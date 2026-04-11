import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import { setSearchQuery } from "./redux/jobSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const job_categories = [
  "Frontend Developer",
  "Backend Developer",
  "FullStack Developer",
  "Data Science",
  "UI/UX Designer",
];

const CategoryCarousel = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  return (
    <div className="my-20">
      <Carousel className="w-full max-w-xl mx-auto">
        <CarouselContent className="flex gap-4">
          {job_categories.map((each, index) => (
            <CarouselItem
              key={index}
              className="basis-auto flex justify-center"
            >
              <Button
                variant="outline"
                onClick={() => {
                  dispatch(setSearchQuery(each));
                  navigate("/browse");
                }}
                className="rounded-full px-6 py-2 whitespace-nowrap"
              >
                {each}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
