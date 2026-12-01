import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import React from "react";
import { LogOut, User2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../utils/axios";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/authSlice";
import { toast } from "sonner";

const NavBar = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logoutHandler = async () => {
    try {
      const res = await axios.post("/auth/logout");
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Logout failed");
    }
  };

  const homePath = user?.role === "recruiter" ? "/recruiter/companies" : "/";
  const userInitial = user?.fullname?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="bg-white">
      <div className="flex items-center justify-between mx-auto max-w-5xl h-16 px-4">
        <div>
          <Link to={homePath}>
            <h1 className="text-2xl font-bold">
              JOB<span className="text-[#FF0000]">PORTAL</span>
            </h1>
          </Link>
        </div>
        <div className="flex items-center gap-12">
          {user && user.role === "recruiter" ? (
            <ul className="flex font-medium items-center gap-5">
              <li>
                <Link to="/recruiter/companies">Companies</Link>
              </li>
            </ul>
          ) : (
            <ul className="flex font-medium items-center gap-5">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/jobs">Jobs</Link>
              </li>
              <li>
                <Link to="/browse">Browse</Link>
              </li>
            </ul>
          )}
          {user ? (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer border">
                  <AvatarImage
                    src={user?.profile?.profilePhoto || undefined}
                    alt="profilepic"
                  />
                  <AvatarFallback>{userInitial}</AvatarFallback>
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-70">
                <div>
                  <div className="flex items-start gap-3 py-2">
                    <Avatar className="border">
                      <AvatarImage
                        src={user?.profile?.profilePhoto || undefined}
                        alt="profilepic"
                      />
                      <AvatarFallback>{userInitial}</AvatarFallback>
                    </Avatar>

                    <div className="space-y-1 text-left">
                      <h1 className="font-semibold text-sm">
                        {user?.fullname}
                      </h1>
                      <p className="text-xs text-muted-foreground">
                        {user?.profile?.bio}
                      </p>
                    </div>
                  </div>
                  <div>
                    <div className="flex w-fit items-center gap-2 cursor-pointer">
                      <User2 />
                      <Link to="/profile">
                        <Button variant="link">
                          View Profile
                        </Button>
                      </Link>
                    </div>
                    <div className="flex w-fit items-center gap-2 cursor-pointer">
                      <LogOut />
                      <Button variant="link" onClick={logoutHandler}>
                        Logout
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#6A38C2] hover:bg-[#5b30a6]">
                  Signup
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
