import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({ job }) => {
  const navigate = useNavigate();
  const daysAgoFunction = (time) => {
    if (!time) return 0;
    const created_date = new Date(time);
    const cur_date = new Date();
    const time_difference = cur_date - created_date;
    return Math.max(0, Math.floor(time_difference / (1000 * 24 * 60 * 60)));
  };
  const companyInitial = job?.company?.name?.charAt(0)?.toUpperCase() || "C";

  return (
    <div className="h-full">
      <div className="p-5 rounded-xl shadow-md bg-white border border-gray-200 flex flex-col h-full min-h-[280px] hover:shadow-lg transition text-left">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            {daysAgoFunction(job?.createdAt) === 0
              ? "Today"
              : `${daysAgoFunction(job?.createdAt)} days ago`}
          </p>

          <Button variant="outline" className="rounded-full" size="icon">
            <Bookmark />
          </Button>
        </div>

        <div className="flex items-center gap-2 my-3">
          <Avatar className="w-12 h-12 border">
            <AvatarImage src={job?.company?.logo || undefined} />
            <AvatarFallback>{companyInitial}</AvatarFallback>
          </Avatar>

          <div>
            <h1 className="font-semibold text-base">{job?.company?.name}</h1>
            <p className="text-sm text-gray-500">{job?.location || "India"}</p>
          </div>
        </div>

        <div className="flex-grow">
          <h1 className="font-bold text-lg mb-1">{job?.title}</h1>

          <p className="text-sm text-gray-600 line-clamp-2">
            {job?.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-3">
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

        <div className="flex items-center gap-4 mt-auto pt-4">
          <Button
            onClick={() => navigate(`/description/${job._id}`)}
            variant="outline"
          >
            Details
          </Button>

          <Button className="bg-[#7209b7] hover:bg-[#5a07a3]">
            Save For Later
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Job;
