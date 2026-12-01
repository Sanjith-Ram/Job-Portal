import React, { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import axios from "../utils/axios";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

const initialInput = {
  title: "",
  description: "",
  requirements: "",
  salary: "",
  location: "",
  jobType: "",
  experience: "",
  position: 1,
};

const PostJobDialog = ({ companyId, open, setOpen, onJobCreated }) => {
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState(initialInput);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleOpenChange = (isOpen) => {
    if (!isOpen) {
      setInput(initialInput);
    }
    setOpen(isOpen);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post("/job/post", {
        ...input,
        companyId,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setInput(initialInput);
        setOpen(false);
        onJobCreated?.();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Post New Job</DialogTitle>
          <DialogDescription className="sr-only">
            Fill in the details to post a new job
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submitHandler}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="job-title">Title</Label>
              <Input
                id="job-title"
                name="title"
                value={input.title}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="job-description">Description</Label>
              <Input
                id="job-description"
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="job-requirements">Requirements</Label>
              <Input
                id="job-requirements"
                name="requirements"
                placeholder="React, Node.js, MongoDB"
                value={input.requirements}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="job-salary">Salary (LPA)</Label>
              <Input
                id="job-salary"
                type="number"
                min="0"
                name="salary"
                value={input.salary}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="job-location">Location</Label>
              <Input
                id="job-location"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="job-type">Job Type</Label>
              <Input
                id="job-type"
                name="jobType"
                placeholder="Full-time"
                value={input.jobType}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="job-experience">Experience (Years)</Label>
              <Input
                id="job-experience"
                type="number"
                min="0"
                name="experience"
                value={input.experience}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="job-position">Positions</Label>
              <Input
                id="job-position"
                type="number"
                min="1"
                name="position"
                value={input.position}
                onChange={changeEventHandler}
                className="mt-1"
              />
            </div>
          </div>

          {loading ? (
            <Button disabled className="w-full mt-4">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Posting...
            </Button>
          ) : (
            <Button type="submit" className="w-full mt-4">
              Post Job
            </Button>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PostJobDialog;
