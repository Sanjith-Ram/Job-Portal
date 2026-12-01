import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, Mail, Pen } from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { useSelector } from "react-redux";
import NavBar from "./shared/Navbar";
import AppliedJobsTable from "./AppliedJobsTable";
import UpdateProfileDialog from "./updateProfileDialog";
import UpdateProfilePicDialog from "./updateProfilePicDialog";

const Profile = () => {
  const [open, setOpen] = useState(false);
  const [dialogKey, setDialogKey] = useState(0);
  const [openProfilePic, setOpenProfilePic] = useState(false);
  const [picDialogKey, setPicDialogKey] = useState(0);

  const user = useSelector((state) => state.auth.user);
  const isRecruiter = user?.role === "recruiter";
  const userInitial = user?.fullname?.charAt(0)?.toUpperCase() || "U";

  return (
    <div>
      <NavBar />
      <div className="max-w-4xl mx-auto bg-white shadow-lg border border-gray-100 rounded-2xl my-8 p-8 text-left">
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group w-fit">
              <Avatar className="h-24 w-24 border">
                <AvatarImage src={user?.profile?.profilePhoto || undefined} />
                <AvatarFallback className="text-2xl">{userInitial}</AvatarFallback>
              </Avatar>

              <button
                type="button"
                aria-label="Update profile picture"
                onClick={() => {
                  setPicDialogKey((k) => k + 1);
                  setOpenProfilePic(true);
                }}
                className="absolute -top-1 -right-1 bg-white p-1 rounded-full shadow opacity-0 group-hover:opacity-100 transition"
              >
                <Pen size={16} />
              </button>
            </div>
            <div>
              <h1 className="font-medium text-xl">{user?.fullname}</h1>
              <p>{user?.profile?.bio}</p>
            </div>
          </div>
          <Button
            onClick={() => {
              setDialogKey((k) => k + 1);
              setOpen(true);
            }}
            className="text-right"
            variant="outline"
          >
            <Pen />
          </Button>
        </div>
        <div className="my-5">
          <div className="flex items-center gap-3 my-2">
            <Mail />
            <span>{user?.email}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700 my-2">
            <Contact />
            <span>{user?.phoneNumber}</span>
          </div>
        </div>
        {!isRecruiter ? (
          <div className="my-6">
            <h1 className="text-lg text-start font-semibold mb-3">Skills</h1>

            <div className="flex flex-wrap gap-2">
              {user?.profile?.skills?.length > 0 ? (
                user.profile.skills.map((item, index) => (
                  <Badge
                    key={index}
                    className="bg-blue-100 text-blue-700 hover:bg-blue-200"
                  >
                    {item}
                  </Badge>
                ))
              ) : (
                <span className="text-gray-400">No skills added</span>
              )}
            </div>
          </div>
        ) : null}
        {!isRecruiter ? (
          <div className="my-6">
            <div className="flex items-center">
              <Label className="text-lg font-semibold mr-10">Resume</Label>

              {user?.profile?.resume ? (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={user?.profile?.resume}
                  className="text-blue-600 hover:underline font-medium"
                >
                  {user?.profile?.resumeOriginalName || "View Resume"}
                </a>
              ) : (
                <span className="text-gray-400">No resume uploaded</span>
              )}
            </div>
          </div>
        ) : null}
      </div>
      {!isRecruiter ? (
        <div className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-6 mt-6">
          <h1 className="font-bold text-lg my-5 text-left">Applied Jobs</h1>
          <AppliedJobsTable />
        </div>
      ) : null}
      <UpdateProfileDialog key={dialogKey} open={open} setOpen={setOpen} />
      <UpdateProfilePicDialog
        key={`pic-${picDialogKey}`}
        open={openProfilePic}
        setOpenProfilePic={setOpenProfilePic}
      />
    </div>
  );
};

export default Profile;
