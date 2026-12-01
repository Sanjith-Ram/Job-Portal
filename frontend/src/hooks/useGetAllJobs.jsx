import { useDispatch } from "react-redux";
import axios from "../components/utils/axios";
import { useEffect } from "react";
import { setJobs } from "@/components/redux/jobSlice";

const useGetAllJobs = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    let ignore = false;
    const getJobs = async () => {
      try {
        const response = await axios.get("/job/get");
        if (!ignore && response.data.success) {
          dispatch(setJobs(response.data.jobs));
        }
      } catch (err) {
        console.log(err);
      }
    };
    getJobs();
    return () => {
      ignore = true;
    };
  }, [dispatch]);
};

export default useGetAllJobs;
