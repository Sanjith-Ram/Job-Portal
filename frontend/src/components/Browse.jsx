import React, { useEffect, useState } from "react";
import Job from "./Job";
import NavBar from "./shared/Navbar";
import { useDispatch, useSelector } from "react-redux";
import axios from "../components/utils/axios";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { setSearchQuery } from "./redux/jobSlice";

const Browse = () => {
  const { searchQuery } = useSelector((store) => store.job);
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchHandler = () => {
    dispatch(setSearchQuery(query));
    navigate("/browse");
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(`/job/get?keyword=${searchQuery}`);
        if (res.data.success) {
          setJobs(res.data.jobs);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobs();
  }, [searchQuery]);

  return (
    <div>
      <NavBar />

      <div className="max-w-7xl mx-auto my-10">
        <div className="flex items-center justify-around my-10">
          <h1 className="font-bold text-xl">Search Results ({jobs.length})</h1>

          <div className="flex items-center gap-2 border rounded-full shadow-sm">
            <Input
              type="text"
              placeholder="Search jobs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border-none outline-none focus-visible:ring-0"
            />

            <Button
              onClick={searchHandler}
              className="rounded-r-full bg-[#6A38C2]"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {jobs.map((job) => (
            <Job key={job._id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Browse;
