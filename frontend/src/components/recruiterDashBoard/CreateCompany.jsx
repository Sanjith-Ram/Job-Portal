import React, { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import axios from "../../components/utils/axios";
import { toast } from "sonner";

const CreateCompany = ({ open, setOpen ,getCompanies}) => {
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);

  const registerNewCompany = async () => {
    if (!companyName.trim()) {
      toast.error("Company name is required");
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post(
        "/company/register",
        { companyName },
        {
          withCredentials: true,
        },
      );
      if (response?.data?.success) {
        toast.success(response.data.message);
        setCompanyName("");
        setOpen(false);
        getCompanies()
      }
    } catch (e) {
      console.log(e)
      toast.error(e.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // const navigate = useNavigate();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Company</DialogTitle>
        </DialogHeader>
        <div className="max-w-4xl mx-auto">
          <div className="my-10">
            <h1 className="font-bold text-2xl">Your Company Name</h1>
            <p className="text-gray-500">
              What would you like to give your company name? you can change this
              later.
            </p>
          </div>

          <Label>Company Name</Label>
          <Input
            type="text"
            className="my-2"
            placeholder="JobHunt, Microsoft etc."
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <div className="flex items-center gap-2 my-10">
            <Button onClick={registerNewCompany} disabled={loading}>
              {loading ? "Creating..." : "Continue"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateCompany;
