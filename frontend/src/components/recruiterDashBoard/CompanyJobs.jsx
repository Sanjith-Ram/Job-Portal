import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../components/utils/axios";
import NavBar from "../shared/Navbar";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

import { MoreHorizontal, Eye, MapPin, IndianRupee } from "lucide-react";
import { Button } from "../ui/button";

import PostJobDialog from "./CreateJob";

const CompanyJobs = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    const fetchJobs = async () => {
      try {
        const res = await axios.get(`/job/company/${companyId}`);
        if (!ignore && res.data.success) {
          setJobs(res.data.jobs);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchJobs();
    return () => {
      ignore = true;
    };
  }, [companyId, refreshKey]);

  return (
    <div>
      <NavBar />
      <div className="max-w-6xl mx-auto mt-10 px-4">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
            Jobs Posted
          </h1>
          <p className="text-gray-500 text-sm">
            Manage and view all jobs posted by your company
          </p>
        </div>

        {/* New Job Button */}
        <div className="w-full flex justify-end px-5 my-5">
          <Button onClick={() => setOpen(true)}>New Job</Button>
        </div>

        {/* Dialog */}
        <PostJobDialog
          open={open}
          setOpen={setOpen}
          companyId={companyId}
          onJobCreated={() => setRefreshKey((k) => k + 1)}
        />

        {/* Table */}
        <div className="bg-white dark:bg-gray-900 rounded-xl">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 dark:bg-gray-800">
                <TableHead className="text-center">Role</TableHead>
                <TableHead className="text-center">Location</TableHead>
                <TableHead className="text-center">Job Type</TableHead>
                <TableHead className="text-center">Salary</TableHead>
                <TableHead className="text-center">Posted</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {jobs.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-10 text-gray-500"
                  >
                    No jobs posted yet
                  </TableCell>
                </TableRow>
              ) : (
                jobs.map((job) => (
                  <TableRow
                    key={job._id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  >
                    <TableCell className="text-center font-medium text-gray-800 dark:text-gray-200">
                      {job.title}
                    </TableCell>

                    <TableCell className="text-center text-gray-600 dark:text-gray-400">
                      <div className="flex justify-center items-center gap-1">
                        <MapPin className="w-4" />
                        {job.location}
                      </div>
                    </TableCell>

                    <TableCell className="text-center">
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                        {job.jobType}
                      </span>
                    </TableCell>

                    <TableCell className="text-center">
                      <div className="flex justify-center items-center gap-1">
                        <IndianRupee className="w-4" />
                        {job?.salary?.toLocaleString()}
                      </div>
                    </TableCell>

                    <TableCell className="text-gray-500 text-center">
                      {job?.createdAt?.split("T")[0]}
                    </TableCell>

                    <TableCell className="text-center">
                      <Popover>
                        <PopoverTrigger className="cursor-pointer">
                          <MoreHorizontal />
                        </PopoverTrigger>

                        <PopoverContent className="w-40">
                          <div
                            onClick={() => navigate(`/job/${job._id}/applicant`)}
                            className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                          >
                            <Eye className="w-4" />
                            Applicants
                          </div>
                        </PopoverContent>
                      </Popover>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default CompanyJobs;
