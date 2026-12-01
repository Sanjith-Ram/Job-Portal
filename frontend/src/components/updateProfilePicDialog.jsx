import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useDispatch } from "react-redux";
import axios from "../components/utils/axios";
import { Loader2 } from "lucide-react";
import { setUser } from "./redux/authSlice";
import { toast } from "sonner";

const UpdateProfilePicDialog = ({ open, setOpenProfilePic }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  const fileChangeHandler = (e) => {
    setFile(e.target.files?.[0] || null);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please select an image file");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    try {
      setLoading(true);
      const response = await axios.post("/auth/updateProfilePic", formData);
      if (response.data.success) {
        dispatch(setUser(response.data.user));
        toast.success(response.data.message);
        setOpenProfilePic(false);
      }
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Failed to update profile picture");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpenProfilePic}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Profile Picture</DialogTitle>
          <DialogDescription className="sr-only">
            Upload a new profile picture
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submitHandler}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="profile-pic-file" className="text-right">
                Profile Pic
              </Label>
              <Input
                id="profile-pic-file"
                name="file"
                type="file"
                accept="image/*"
                onChange={fileChangeHandler}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            {loading ? (
              <Button disabled className="w-full my-4">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
              </Button>
            ) : (
              <Button type="submit" className="w-full my-4">
                Update
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfilePicDialog;
