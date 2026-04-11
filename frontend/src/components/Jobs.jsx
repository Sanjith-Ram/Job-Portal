import React from "react";
import NavBar from "./shared/Navbar";
import Job from "./Job";
import { motion } from 'framer-motion';
import { useSelector } from "react-redux";

// const jobs = [
//   {
//     _id: "1",
//     title: "Frontend Developer",
//     company: "Google",
//     location: "Bangalore, India",
//     jobType: "Full-time",
//     salary: 18,
//     positions: 3,
//     description: "Build modern user interfaces using React and Tailwind CSS.",
//     createdAt: new Date() - 4*86400000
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
//     createdAt: new Date() - 2*86400000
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
//     createdAt: new Date() - 2*86400000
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
//     createdAt: new Date() - 2*86400000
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
//     createdAt: new Date() - 2*86400000
//   },
//   {
//     _id: "6",
//     title: "Data Scientist",
//     company: "Meta",
//     location: "Bangalore, India",
//     jobType: "Full-time",
//     salary: 28,
//     positions: 2,
//     description: "Analyze large datasets and build machine learning models.",
//     createdAt: new Date() - 2*86400000
//   },
//   {
//     _id: "7",
//     title: "Mobile App Developer",
//     company: "Uber",
//     location: "Hyderabad, India",
//     jobType: "Full-time",
//     salary: 19,
//     positions: 3,
//     description: "Develop cross-platform mobile apps using React Native.",
//     createdAt: new Date() - 2*86400000
//   },
//   {
//     _id: "8",
//     title: "Cloud Engineer",
//     company: "IBM",
//     location: "Chennai, India",
//     jobType: "Full-time",
//     salary: 21,
//     positions: 2,
//     description: "Work with AWS and Azure cloud services.",
//     createdAt: new Date() - 2*86400000
//   },
// ];

const Jobs = () => {
  const jobs = useSelector(state=>state.job.jobs)
  return (
    <div>
      <NavBar />
      <div className="max-w-7xl mx-auto mt-5">
        <div className="flex gap-5">
          {jobs.length <= 0 ? (
            <span>Job not found</span>
          ) : (
            <div className="flex-1 h-[88vh] overflow-y-auto pb-5">
              <div className="grid grid-cols-3 gap-4">
                {jobs.map((job) => (
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                    key={job?._id}
                  >
                    <Job job={job} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
