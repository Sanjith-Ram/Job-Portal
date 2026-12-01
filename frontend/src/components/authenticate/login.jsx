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
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "../redux/authSlice";

function Login() {
  const navigate = useNavigate();
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });

  const dispatch = useDispatch();
  const loading = useSelector((state) => state.auth.loading);
  const [showStatus, setShowStatus] = useState(false);

  const onChangingInput = (e) => {
    setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await axios.post("/auth/login", input);
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigate(res.data.user.role === "recruiter" ? "/recruiter/companies" : "/");
        toast.success(res.data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      dispatch(setLoading(false));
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
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              value={input.email}
              name="email"
              onChange={onChangingInput}
              placeholder="user@gmail.com"
              className="mt-1"
            />
          </div>
          <div className="my-2">
            <Label htmlFor="login-password">Password</Label>
            <div className="relative mt-1">
              <Input
                id="login-password"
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
          <div className="flex items-center justify-between">
            <RadioGroup className="flex items-center gap-4 my-5">
              <div className="flex items-center space-x-2">
                <Input
                  id="r1"
                  type="radio"
                  name="role"
                  value="candidate"
                  checked={input.role === "candidate"}
                  onChange={onChangingInput}
                  className="cursor-pointer w-4 h-4"
                />
                <Label htmlFor="r1" className="cursor-pointer">Candidate</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  id="r2"
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={onChangingInput}
                  className="cursor-pointer w-4 h-4"
                />
                <Label htmlFor="r2" className="cursor-pointer">Recruiter</Label>
              </div>
            </RadioGroup>
          </div>

          {loading ? (
            <Button disabled className="w-full my-4">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
            </Button>
          ) : (
            <Button type="submit" className="w-full my-4">
              Login
            </Button>
          )}

          <span className="text-sm">
            Don't have an account?
            <Link to="/signup" className="text-blue-600 ml-1">
              Signup
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
}

export default Login;
