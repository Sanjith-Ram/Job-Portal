import axios from "../components/utils/axios";
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import React, { useEffect, useState } from "react";

const AppliedJobsTable = () => {
  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {
    let ignore = false;
    const fetchJobs = async () => {
      try {
        const response = await axios.get("/application/get");
        if (!ignore && response.data.success) {
          setAppliedJobs(response.data.applications);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchJobs();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div>
      <Table>
        <TableCaption>Your applied jobs</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="text-center">Date</TableHead>
            <TableHead className="text-center">Job Role</TableHead>
            <TableHead className="text-center">Company</TableHead>
            <TableHead className="text-center">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {appliedJobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-5 text-gray-500">
                You haven't applied to any job yet.
              </TableCell>
            </TableRow>
          ) : (
            appliedJobs.map((each) => (
              <TableRow key={each._id}>
                <TableCell className="text-center">
                  {each?.createdAt?.split("T")[0]}
                </TableCell>
                <TableCell className="text-center">
                  {each?.job?.title || "N/A"}
                </TableCell>
                <TableCell className="text-center">
                  {each?.job?.company?.name || "N/A"}
                </TableCell>
                <TableCell className="text-center">
                  <Badge
                    className={
                      each.status === "rejected"
                        ? "bg-red-400"
                        : each.status === "pending"
                          ? "bg-gray-400"
                          : "bg-green-400"
                    }
                  >
                    {each?.status?.toUpperCase()}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobsTable;
