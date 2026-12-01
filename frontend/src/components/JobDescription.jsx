import { useNavigate, useParams } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import React, { useEffect, useState } from "react";
import axios from "../components/utils/axios";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import NavBar from "./shared/Navbar";

const JobDescription = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const { user } = useSelector((store) => store.auth);

  const isApplied = job?.applications?.some(
    (application) =>
      application?.applicant?.toString() === user?._id?.toString(),
  );

  useEffect(() => {
    let ignore = false;
    const fetchJob = async () => {
      try {
        const res = await axios.get(`/job/get/${id}`);
        if (!ignore && res.data.success) {
          setJob(res.data.job);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchJob();
    return () => {
      ignore = true;
    };
  }, [id]);

  const applyJobHandler = async () => {
    if (!user) {
      toast.error("Please login to apply");
      navigate("/login");
      return;
    }
    try {
      const response = await axios.post(`/application/apply/${id}`);
      if (response.data.success) {
        const res = await axios.get(`/job/get/${id}`);
        if (res.data.success) {
          setJob(res.data.job);
        }
        toast.success(response.data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Failed to apply");
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-5xl mx-auto my-12 bg-white border border-gray-200 rounded-xl shadow-md p-8 text-left">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="font-bold text-2xl text-gray-900">{job?.title}</h1>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              <Badge className="text-blue-700 font-semibold bg-blue-50">
                {job?.position} Positions
              </Badge>

              <Badge className="text-red-600 font-semibold bg-red-50">
                {job?.jobType}
              </Badge>

              <Badge className="text-purple-700 font-semibold bg-purple-50">
                {job?.salary} LPA
              </Badge>
            </div>
          </div>

          {user?.role !== "recruiter" && (
            <Button
              onClick={isApplied ? undefined : applyJobHandler}
              disabled={isApplied}
              className={`px-6 py-2 rounded-lg text-white transition ${
                isApplied
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-[#7209b7] hover:bg-[#5f32ad]"
              }`}
            >
              {isApplied ? "Already Applied" : "Apply Now"}
            </Button>
          )}
        </div>

        <div className="border-b border-gray-200 my-6"></div>

        <div className="space-y-3 text-gray-700">
          <p>
            <span className="font-semibold text-gray-900">Role:</span>{" "}
            {job?.title}
          </p>

          <p>
            <span className="font-semibold text-gray-900">Location:</span>{" "}
            {job?.location}
          </p>

          <p>
            <span className="font-semibold text-gray-900">Description:</span>{" "}
            {job?.description}
          </p>

          <p>
            <span className="font-semibold text-gray-900">Experience:</span>{" "}
            {job?.experienceLevel !== undefined ? `${job.experienceLevel} Years` : ""}
          </p>

          <p>
            <span className="font-semibold text-gray-900">Salary:</span>{" "}
            {job?.salary} LPA
          </p>

          <p>
            <span className="font-semibold text-gray-900">Total Applicants:</span>{" "}
            {job?.applications?.length ?? 0}
          </p>

          <p>
            <span className="font-semibold text-gray-900">Posted Date:</span>{" "}
            {job?.createdAt?.split("T")[0]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default JobDescription;
