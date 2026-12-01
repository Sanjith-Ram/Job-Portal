import React, { useEffect, useState } from "react";
import Job from "./Job";
import NavBar from "./shared/Navbar";
import { useDispatch, useSelector } from "react-redux";
import axios from "../components/utils/axios";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { setSearchQuery } from "./redux/jobSlice";

const Browse = () => {
  const { searchQuery } = useSelector((store) => store.job);
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState(searchQuery);
  const dispatch = useDispatch();

  const searchHandler = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(query));
  };

  useEffect(() => {
    let ignore = false;
    const fetchJobs = async () => {
      try {
        const res = await axios.get("/job/get", {
          params: {
            keyword: searchQuery,
          },
        });

        if (!ignore && res.data.success) {
          setJobs(res.data.jobs);
        }
      } catch (error) {
        console.log(error);
        if (!ignore) {
          setJobs([]);
        }
      }
    };

    fetchJobs();
    return () => {
      ignore = true;
    };
  }, [searchQuery]);

  return (
    <div>
      <NavBar />

      <div className="max-w-7xl mx-auto my-10">
        <div className="flex items-center justify-around my-10">
          <h1 className="font-bold text-xl">Search Results ({jobs.length})</h1>

          <form
            onSubmit={searchHandler}
            className="flex items-center gap-2 border rounded-full shadow-sm pl-2"
          >
            <Input
              type="text"
              placeholder="Search jobs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border-none outline-none focus-visible:ring-0"
            />

            <Button
              type="submit"
              className="rounded-r-full bg-[#6A38C2]"
            >
              <Search className="h-5 w-5" />
            </Button>
          </form>
        </div>

        {jobs.length === 0 ? (
          <p className="text-center text-gray-500 my-10">No jobs found.</p>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {jobs.map((job) => (
              <Job key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;
