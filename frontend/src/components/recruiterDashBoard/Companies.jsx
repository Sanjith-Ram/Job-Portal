import React from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import NavBar from "../shared/Navbar";
import CompanyTable from "./CompanyTable";
import CreateCompany from "./CreateCompany";
import axios from "../../components/utils/axios";
import { useEffect, useState } from "react";

const Companies = () => {
  const [searchCompany, setSearchCompany] = useState("");
  const [open, setOpen] = useState(false);
  const [companies, setCompanies] = useState([]);
  const getCompanies = async () => {
    try {
      const response = await axios.get("/company/get");
      if (response.data.success) {
        setCompanies(response.data.companies);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getCompanies();
  }, []);

  return (
    <div>
      <NavBar />
      <div className="max-w-6xl mx-auto my-10">
        <div className="flex items-center justify-between my-5">
          <Input
            className="w-fit"
            placeholder="Filter by name"
            value={searchCompany}
            onChange={(e) => setSearchCompany(e.target.value)}
          />
          <Button onClick={() => setOpen(true)}>New Company</Button>
        </div>
        <CompanyTable searchCompany={searchCompany } companies={ companies} />
        <CreateCompany open={open} setOpen={setOpen} getCompanies={getCompanies} />
      </div>
    </div>
  );
};

export default Companies;
