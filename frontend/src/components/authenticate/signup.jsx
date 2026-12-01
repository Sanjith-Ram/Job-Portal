import React, { useState } from "react";
import NavBar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import axios from "../utils/axios";

function Signup() {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: null,
  });

  const [loading, setLoading] = useState(false);
  const [showStatus, setShowStatus] = useState(false);

  const onChangingInput = (e) => {
    setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const changeFileHandler = (e) => {
    setInput((prev) => ({ ...prev, file: e.target.files?.[0] || null }));
  };

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("fullname", input.fullname);
    formdata.append("email", input.email);
    formdata.append("password", input.password);
    formdata.append("phoneNumber", input.phoneNumber);
    formdata.append("role", input.role);
    if (input.file) {
      formdata.append("file", input.file);
    }

    try {
      setLoading(true);
      const res = await axios.post("/auth/register", formdata);
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <NavBar />
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form
          onSubmit={submitHandler}
          className="w-full max-w-md border border-gray-200 rounded-md p-6 my-10 text-left"
        >
          <div className="my-2">
            <Label htmlFor="signup-fullname">Full Name</Label>
            <Input
              id="signup-fullname"
              type="text"
              value={input.fullname}
              name="fullname"
              onChange={onChangingInput}
              placeholder="your name"
              className="mt-1"
            />
          </div>
          <div className="my-2">
            <Label htmlFor="signup-email">Email</Label>
            <Input
              id="signup-email"
              type="email"
              value={input.email}
              name="email"
              onChange={onChangingInput}
              placeholder="user@gmail.com"
              className="mt-1"
            />
          </div>
          <div className="my-2">
            <Label htmlFor="signup-password">Password</Label>
            <div className="relative mt-1">
              <Input
                id="signup-password"
                type={showStatus ? "text" : "password"}
                value={input.password}
                name="password"
                onChange={onChangingInput}
                placeholder="enter your password"
                className="pr-10"
              />
              <button
                type="button"
                aria-label={showStatus ? "Hide password" : "Show password"}
                onClick={() => setShowStatus((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showStatus ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div className="my-2">
            <Label htmlFor="signup-phone">Phone</Label>
            <Input
              id="signup-phone"
              type="text"
              value={input.phoneNumber}
              name="phoneNumber"
              onChange={onChangingInput}
              placeholder="enter your phone number"
              className="mt-1"
            />
          </div>
          <div className="flex items-center justify-between">
            <RadioGroup className="flex items-center gap-4 my-5">
              <div className="flex items-center space-x-2">
                <Input
                  id="signup-r1"
                  type="radio"
                  name="role"
                  value="candidate"
                  checked={input.role === "candidate"}
                  onChange={onChangingInput}
                  className="cursor-pointer w-4 h-4"
                />
                <Label htmlFor="signup-r1" className="cursor-pointer">Candidate</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  id="signup-r2"
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={onChangingInput}
                  className="cursor-pointer w-4 h-4"
                />
                <Label htmlFor="signup-r2" className="cursor-pointer">Recruiter</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="flex items-center gap-2 my-2">
            <Label htmlFor="signup-file">Profile</Label>
            <Input
              id="signup-file"
              accept="image/*"
              type="file"
              onChange={changeFileHandler}
              className="cursor-pointer"
            />
          </div>

          {loading ? (
            <Button disabled className="w-full my-4">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
            </Button>
          ) : (
            <Button type="submit" className="w-full my-4">
              Signup
            </Button>
          )}

          <span className="text-sm">
            Already have an account?
            <Link to="/login" className="text-blue-600 ml-1">
              Login
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
}

export default Signup;
