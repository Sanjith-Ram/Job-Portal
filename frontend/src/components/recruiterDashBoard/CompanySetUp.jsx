import React, { useEffect, useState } from "react";
import NavBar from "../shared/Navbar";
import { Label } from "../ui/label";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../../components/utils/axios";
import { toast } from "sonner";

const CompanySetUp = () => {
  const navigate = useNavigate();
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });
  
  useEffect(() => {
    let ignore = false;
    const fetchCompany = async () => {
      try {
        const res = await axios.get(`/company/get/${params.id}`);
        if (!ignore && res.data.success) {
          setInput({
            name: res.data.company.name || "",
            description: res.data.company.description || "",
            website: res.data.company.website || "",
            location: res.data.company.location || "",
            file: null,
          });
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchCompany();
    return () => {
      ignore = true;
    };
  }, [params.id]);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const changeFileHandler = (e) => {
    const file = e.target.files?.[0] || null;
    setInput({ ...input, file });
  };
  const submitHandler = async (e) => {
    e.preventDefault();

    const formdata = new FormData();
    formdata.append("name", input.name);
    formdata.append("description", input.description);
    formdata.append("website", input.website);
    formdata.append("location", input.location);

    if (input.file) {
      formdata.append("file", input.file);
    }

    try {
      setLoading(true);

      const res = await axios.put(`/company/update/${params.id}`, formdata);

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/recruiter/companies");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to update company");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <NavBar />
      <div className="max-w-xl mx-auto my-10 px-4 text-left">
        <form onSubmit={submitHandler}>
          <div className="flex items-center gap-5 p-8">
            <Button
              onClick={() => navigate("/recruiter/companies")}
              variant="outline"
              className="flex items-center gap-2 text-gray-500 font-semibold"
              type="button"
            >
              <ArrowLeft />
              <span>Back</span>
            </Button>
            <h1 className="font-bold text-xl">Company Setup</h1>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="company-name">Company Name</Label>
              <Input
                id="company-name"
                type="text"
                name="name"
                value={input.name}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="company-description">Description</Label>
              <Input
                id="company-description"
                type="text"
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="company-website">Website</Label>
              <Input
                id="company-website"
                type="text"
                name="website"
                value={input.website}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="company-location">Location</Label>
              <Input
                id="company-location"
                type="text"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="company-logo">Logo</Label>
              <Input
                id="company-logo"
                type="file"
                accept="image/*"
                onChange={changeFileHandler}
                className="mt-1"
              />
            </div>
          </div>
          {loading ? (
            <Button disabled className="w-full my-4">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
            </Button>
          ) : (
            <Button type="submit" className="w-full my-4">
              Update
            </Button>
          )}
        </form>
      </div>
    </div>
  );
};

export default CompanySetUp;
