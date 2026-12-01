import { useNavigate } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import React from "react";

const LatestJobCard = ({ job }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
    >
      <div className="mb-3">
        <h1 className="font-semibold text-lg text-gray-800">{job?.company?.name}</h1>
        <p className="text-sm text-gray-500">{job?.location || job?.company?.location}</p>
      </div>

      <div className="mb-4">
        <h2 className="font-bold text-xl text-gray-900">{job?.title}</h2>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
          {job?.description || job?.company?.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 justify-center">
        <Badge className="text-blue-700 font-semibold bg-blue-50">
          {job?.position} Positions
        </Badge>

        <Badge className="text-[#F83002] font-semibold bg-red-50">
          {job?.jobType}
        </Badge>

        <Badge className="text-[#7209b7] font-semibold bg-purple-50">
          {job?.salary} LPA
        </Badge>
      </div>
    </div>
  );
};

export default LatestJobCard;
