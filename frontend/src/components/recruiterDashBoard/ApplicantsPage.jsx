import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../components/utils/axios";
import { toast } from "sonner";
import NavBar from "../shared/Navbar";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";

const ApplicantsPage = () => {
  const { jobId } = useParams();

  const [applicants, setApplicants] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    const fetchApplicants = async () => {
      try {
        const res = await axios.get(`/application/${jobId}/applicants`);
        if (!ignore && res.data.success) {
          setApplicants(res.data.jobApplicants.applications);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchApplicants();
    return () => {
      ignore = true;
    };
  }, [jobId, refreshKey]);

  const updateStatus = async (id, status) => {
    try {
      const res = await axios.post(`/application/status/${id}/update`, {
        status,
      });
      if (res.data.success) {
        setRefreshKey((k) => k + 1);
        toast.success(res.data.message || "Status updated");
      }
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-6xl mx-auto my-10 px-4">
        <h1 className="text-2xl font-bold mb-6">Applicants</h1>
        <Table>
          <TableCaption className="mt-10">applications</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="text-center">Name</TableHead>
              <TableHead className="text-center">Resume</TableHead>
              <TableHead className="text-center">Applied At</TableHead>
              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applicants.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-5 text-gray-500">
                  No applications yet.
                </TableCell>
              </TableRow>
            ) : (
              applicants.map((each) => (
                <TableRow key={each._id}>
                  <TableCell className="text-center">
                    {each?.applicant?.fullname || "N/A"}
                  </TableCell>
                  <TableCell className="text-center">
                    {each?.applicant?.profile?.resume ? (
                      <a
                        href={each.applicant.profile.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline"
                      >
                        View
                      </a>
                    ) : (
                      <span className="text-gray-400">No resume</span>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    {each?.createdAt?.split("T")[0]}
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
                      <select
                        className="rounded px-2 py-1 text-black bg-white/80 cursor-pointer"
                        value={each.status}
                        onChange={(e) => updateStatus(each._id, e.target.value)}
                      >
                        <option value="pending" className="text-black">
                          Reviewing
                        </option>
                        <option value="accepted" className="text-black">
                          Shortlisted
                        </option>
                        <option value="rejected" className="text-black">
                          Rejected
                        </option>
                      </select>
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ApplicantsPage;
