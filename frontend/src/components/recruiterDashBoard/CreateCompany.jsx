import React, { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import axios from "../../components/utils/axios";
import { toast } from "sonner";

const CreateCompany = ({ open, setOpen, getCompanies }) => {
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOpenChange = (isOpen) => {
    if (!isOpen) {
      setCompanyName("");
    }
    setOpen(isOpen);
  };

  const registerNewCompany = async (e) => {
    e.preventDefault();
    if (!companyName.trim()) {
      toast.error("Company name is required");
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post("/company/register", {
        companyName: companyName.trim(),
      });
      if (response?.data?.success) {
        toast.success(response.data.message);
        setCompanyName("");
        setOpen(false);
        getCompanies();
      }
    } catch (e) {
      console.log(e);
      toast.error(e?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Company</DialogTitle>
          <DialogDescription className="sr-only">
            Register a new company
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={registerNewCompany} className="max-w-4xl mx-auto">
          <div className="my-6">
            <h1 className="font-bold text-2xl">Your Company Name</h1>
            <p className="text-gray-500">
              What would you like to give your company name? you can change this
              later.
            </p>
          </div>

          <Label htmlFor="company-name-input">Company Name</Label>
          <Input
            id="company-name-input"
            type="text"
            className="my-2"
            placeholder="JobHunt, Microsoft etc."
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <div className="flex items-center gap-2 my-6">
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Continue"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateCompany;
