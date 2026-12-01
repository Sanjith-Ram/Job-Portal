import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Briefcase, Edit2, MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CompanyTable = ({ searchCompany, companies = [] }) => {
  const navigate = useNavigate();
  const filteredCompanies = companies.filter((company) =>
    company?.name?.toLowerCase().includes(searchCompany.toLowerCase()),
  );
  return (
    <div>
      <Table>
        <TableCaption></TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="text-center">Logo</TableHead>
            <TableHead className="text-center">Name</TableHead>
            <TableHead className="text-center">Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredCompanies.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-5">
                No companies found
              </TableCell>
            </TableRow>
          ) : (
            filteredCompanies?.map((each) => (
              <TableRow key={each._id}>
                <TableCell className="text-center">
                  <div className="flex justify-center items-center w-full">
                    <Avatar>
                      <AvatarImage
                        src={
                          each.logo || "https://placehold.co/100x100?text=Logo"
                        }
                        alt="company logo"
                      />
                    </Avatar>
                  </div>
                </TableCell>
                <TableCell className="text-center">{each.name}</TableCell>
                <TableCell className="text-center">
                  {each?.createdAt?.split("T")[0]}
                </TableCell>
                <TableCell className="text-right cursor-pointer">
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal />
                    </PopoverTrigger>
                    <PopoverContent className="w-32">
                      <div
                        onClick={() => navigate(`/company/${each._id}`)}
                        className="flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                      >
                        <Edit2 className="w-4 h-4" />
                        <span>Edit</span>
                      </div>

                      <div
                        onClick={() => navigate(`/company/${each._id}/jobs`)}
                        className="flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                      >
                        <Briefcase className="w-4 h-4" />
                        <span>Jobs</span>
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
  );
};

export default CompanyTable;
