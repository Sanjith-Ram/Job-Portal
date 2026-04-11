import { useDispatch } from "react-redux";
import axios from "../components/utils/axios";
import React, { useEffect } from "react";
import { setJobs } from "@/components/redux/jobSlice";

const useGetAllJobs = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await axios.get("/job/get", {
          withCredentials: true,
        });
        if (response.data.success) {
          dispatch(setJobs(response.data.jobs));
        }
      } catch (err) {
        console.log(err);
      }
    };
    getJobs()
  }, []);
};

export default useGetAllJobs;
