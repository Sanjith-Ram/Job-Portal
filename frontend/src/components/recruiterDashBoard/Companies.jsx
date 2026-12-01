import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import NavBar from "../shared/Navbar";
import CompanyTable from "./CompanyTable";
import CreateCompany from "./CreateCompany";
import axios from "../../components/utils/axios";

const Companies = () => {
  const [searchCompany, setSearchCompany] = useState("");
  const [open, setOpen] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    const getCompanies = async () => {
      try {
        const response = await axios.get("/company/get");
        if (!ignore && response.data.success) {
          setCompanies(response.data.companies);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getCompanies();
    return () => {
      ignore = true;
    };
  }, [refreshKey]);

  return (
    <div>
      <NavBar />
      <div className="max-w-6xl mx-auto my-10 px-4">
        <div className="flex items-center justify-between my-5">
          <Input
            className="w-fit"
            placeholder="Filter by name"
            value={searchCompany}
            onChange={(e) => setSearchCompany(e.target.value)}
          />
          <Button onClick={() => setOpen(true)}>New Company</Button>
        </div>
        <CompanyTable searchCompany={searchCompany} companies={companies} />
        <CreateCompany
          open={open}
          setOpen={setOpen}
          getCompanies={() => setRefreshKey((k) => k + 1)}
        />
      </div>
    </div>
  );
};

export default Companies;
