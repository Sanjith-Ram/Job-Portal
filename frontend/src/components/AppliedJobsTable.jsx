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

// const appliedJobs = [
//   {
//     _id: "1",
//     title: "Frontend Developer",
//     company: "Google",
//     location: "Bangalore, India",
//     jobType: "Full-time",
//     salary: 18,
//     positions: 3,
//     description: "Build modern user interfaces using React and Tailwind CSS.",
//     createdAt: "2026-03-03T10:15:00.000Z",
//     status: "rejected",
//   },
//   {
//     _id: "2",
//     title: "Backend Developer",
//     company: "Amazon",
//     location: "Hyderabad, India",
//     jobType: "Full-time",
//     salary: 20,
//     positions: 2,
//     description: "Develop scalable APIs using Node.js and Express.",
//     createdAt: "2026-03-03T10:15:00.000Z",
//     status: "pending",
//   },
//   {
//     _id: "3",
//     title: "Full Stack Developer",
//     company: "Microsoft",
//     location: "Pune, India",
//     jobType: "Full-time",
//     salary: 22,
//     positions: 4,
//     description: "Work with React, Node.js, MongoDB to build full-stack apps.",
//     createdAt: "2026-03-03T10:15:00.000Z",
//     status: "shortlisted",
//   },
//   {
//     _id: "4",
//     title: "UI/UX Designer",
//     company: "Adobe",
//     location: "Remote",
//     jobType: "Contract",
//     salary: 15,
//     positions: 1,
//     description: "Design intuitive user experiences for web applications.",
//     createdAt: "2026-03-03T10:15:00.000Z",
//     status: "rejected",
//   },
//   {
//     _id: "5",
//     title: "DevOps Engineer",
//     company: "Netflix",
//     location: "Remote",
//     jobType: "Full-time",
//     salary: 25,
//     positions: 2,
//     description: "Manage CI/CD pipelines and cloud infrastructure.",
//     createdAt: "2026-03-03T10:15:00.000Z",
//     status: "rejected",
//   },
// ];

const AppliedJobsTable = () => {
  const [appliedJobs,setAppliedJobs] = useState([])

  useEffect(()=>{
    const fetchJobs = async ()=>{
      const response = await axios.get('/application/get')
      if(response.data.success){
        setAppliedJobs(response.data.applications)
      }
    }
    fetchJobs()
  },[])
  console.log(appliedJobs)
  return (
    <div>
      <Table>
        <TableCaption>your jobs</TableCaption>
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
            <span>You haven't applied any job yet.</span>
          ) : (
            appliedJobs.map((each) => (
              <TableRow key={each._id}>
                <TableCell>{each?.createdAt?.split("T")[0]}</TableCell>
                <TableCell>{each?.job?.title}</TableCell>
                <TableCell>{each?.job?.company?.name}</TableCell>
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
                    {each.status.toUpperCase()}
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
