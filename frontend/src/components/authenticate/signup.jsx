import React from "react";
import { useState } from "react";
import NavBar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Link ,useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import axios from "../utils/axios";

function Signup() {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: "",
  });

  const [loading, setLoading] = useState(false);
  const [showStatus, setShowStatus] = useState(false);

  const onChangingInput = (e) => {
    setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const changeFileHandler = (e) => {
    setInput((prev) => ({ ...prev, file: e.target.files[0] }));
  };

  const navigate = useNavigate()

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
      const res = await axios.post("/auth/register", formdata, {
        withCredentials: true,
      });
      if(res.data.success){
        navigate('/login')
        toast.success(res.data.message)
      }
      console.log(res);
    } catch (err) {
      console.log(err);
      toast.error(err.response.data.message);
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
          className="w-1/2 border border-gray-200 rounded-md p-4 my-10"
        >
          <div className="my-2">
            <Label>Full Name</Label>
            <Input
              type="text"
              value={input.fullname}
              name="fullname"
              onChange={onChangingInput}
              placeholder="your name"
            />
          </div>
          <div className="my-2">
            <Label>Email</Label>
            <Input
              type="email"
              value={input.email}
              name="email"
              onChange={onChangingInput}
              placeholder="user@gmail.com"
            />
          </div>
          <div className="my-2">
            <Label>Password</Label>
            <div className="relative">
              <Input
                type={showStatus ? "text" : "password"}
                value={input.password}
                name="password"
                onChange={onChangingInput}
                placeholder="enter your password"
              />
              <Button
                type="button"
                onClick={() => setShowStatus(!showStatus)}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent hover:bg-transparent p-0"
              >
                {showStatus ? "🙈" : "👁️"}
              </Button>
            </div>
          </div>
          <div className="my-2">
            <Label>Phone</Label>
            <Input
              type="text"
              value={input.phoneNumber}
              name="phoneNumber"
              onChange={onChangingInput}
              placeholder="enter your phone number"
            />
          </div>
          <div className="flex items-center justify-between">
            <RadioGroup className="flex items-center gap-4 my-5">
              <div className="flex items-center space-x-2">
                <Input
                  type="radio"
                  name="role"
                  value="candidate"
                  checked={input.role === "candidate"}
                  onChange={onChangingInput}
                  className="cursor-pointer"
                />
                <Label htmlFor="r1">Candidate</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={onChangingInput}
                  className="cursor-pointer"
                />
                <Label htmlFor="r2">Recruiter</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="flex items-center gap-2 my-2">
            <Label>Profile</Label>
            <Input
              accept="image/*"
              type="file"
              onChange={changeFileHandler}
              className="cursor-pointer"
            />
          </div>

          {loading ? (
            <Button className="w-full my-4">
              {" "}
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait{" "}
            </Button>
          ) : (
            <Button type="submit" className="w-full my-4">
              Signup
            </Button>
          )}

          <span className="text-sm">
            already have an account?
            <Link to="/login" className="text-blue-600 ml-1">
              login
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
}

export default Signup;
