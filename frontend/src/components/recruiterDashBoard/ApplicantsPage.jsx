import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../components/utils/axios";
import { toast } from "sonner";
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
// import { getInlineUrl } from "../utils/cloudinaryurl";

const ApplicantsPage = () => {
  const { jobId } = useParams();

  const [applicants, setApplicants] = useState([]);

  const fetchApplicants = async () => {
    const res = await axios.get(`/application/${jobId}/applicants`);

    if (res.data.success) {
      setApplicants(res.data.jobApplicants.applications);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, [jobId]);

  const updateStatus = async (id, status) => {
    await axios.post(`/application/status/${id}/update`, {
      status,
    });
    fetchApplicants();
    toast("Status updated");
  };

  return (
    <div>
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
            <span>No applications yet.</span>
          ) : (
            applicants.map((each) => (
              <TableRow>
                <TableCell>{each.applicant.fullname}</TableCell>
                <TableCell>
                  <a
                    href={each?.applicant?.profile?.resume}
                    target="_blank"
                    className="text-blue-500"
                  >
                    View
                  </a>
                </TableCell>
                <TableCell>{each.createdAt.split("T")[0]}</TableCell>
                <TableCell>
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
                      className="rounded px-2 py-1 text-black"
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
  );
};

export default ApplicantsPage;
