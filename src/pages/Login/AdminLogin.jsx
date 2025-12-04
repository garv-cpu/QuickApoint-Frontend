import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth, googleProvider, db } from "../../utils/firebase";
import { useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import { doc, setDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import api, { setAuthToken, setUserRole } from "../../components/admin-dashboard/api";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ------------------------
  //  RESET PASSWORD
  // ------------------------
  const handleForgotPassword = async () => {
    if (!email) return toast.error("Enter email first");

    const loading = toast.loading("Sending reset email...");
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success("Reset email sent!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      toast.dismiss(loading);
    }
  };


  // LOGIN
  const login = async (e) => {
    e.preventDefault();
    const loading = toast.loading("Logging in...");

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const token = await cred.user.getIdToken();

      setAuthToken(token);

      // FETCH ROLE FROM BACKEND
      const res = await api.get("/api/auth/role");
      const role = res.data.role;

      setUserRole(role);
      localStorage.setItem("role", role);
      localStorage.setItem("token", token);

      toast.success("Admin logged in!");
      navigate("/admin-dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      toast.dismiss(loading);
    }
  };

  // SIGNUP
  const signup = async (e) => {
    e.preventDefault();
    const loading = toast.loading("Creating admin...");

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, "users", cred.user.uid), { role: "admin" });

      const token = await cred.user.getIdToken();

      setAuthToken(token);
      setUserRole("admin");

      localStorage.setItem("token", token);
      localStorage.setItem("role", "admin");

      toast.success("Admin created!");
      navigate("/admin-dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      toast.dismiss(loading);
    }
  };

  // GOOGLE LOGIN
  const googleLogin = async () => {
    const loading = toast.loading("Signing in...");

    try {
      const cred = await signInWithPopup(auth, googleProvider);

      await setDoc(doc(db, "users", cred.user.uid), { role: "admin" }, { merge: true });

      const token = await cred.user.getIdToken();

      setAuthToken(token);
      setUserRole("admin");

      localStorage.setItem("token", token);
      localStorage.setItem("role", "admin");

      toast.success("Logged in!");
      navigate("/admin-dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      toast.dismiss(loading);
    }
  };
  // ------------------------
  // UI
  // ------------------------
  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0078D7] to-[#00A2FF]">
      {/* Left Illustration */}
      <div className="hidden md:flex w-1/2 items-center justify-center p-10">
        <img src="/admin_illus.svg" className="w-[80%]" alt="Admin Illustration" />
      </div>

      {/* Form */}
      <div className="w-full md:w-1/2 bg-white rounded-l-3xl flex items-center justify-center px-8 md:px-16">
        <form
          className="md:w-96 w-full flex flex-col items-center"
          onSubmit={isSignup ? signup : login}
        >
          <img src="/quick_apoint_logo_no_padding.png" className="w-14 h-14 mb-4" />

          <h2 className="text-3xl font-bold text-gray-900">
            {isSignup ? "Create Admin Account" : "Admin Login"}
          </h2>

          {/* Google */}
          <button
            type="button"
            onClick={googleLogin}
            className="w-full mt-8 bg-gray-100 flex items-center justify-center h-12 rounded-xl"
          >
            <img
              src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleLogo.svg"
              alt="google"
              className="mr-2"
            />
          </button>

          {/* OR */}
          <div className="flex items-center gap-4 w-full my-5">
            <div className="w-full h-px bg-gray-300" />
            <p className="text-sm text-gray-500">or</p>
            <div className="w-full h-px bg-gray-300" />
          </div>

          {/* Email */}
          <div className="flex items-center w-full border border-gray-300 h-12 rounded-xl px-4 gap-2">
            <Mail className="size-4 text-gray-400" />
            <input
              type="email"
              className="w-full bg-transparent text-sm outline-none"
              placeholder="Admin email"
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="flex items-center w-full border border-gray-300 h-12 rounded-xl mt-4 px-4 gap-2">
            <Lock className="size-4 text-gray-400" />
            <input
              type="password"
              className="w-full bg-transparent text-sm outline-none"
              placeholder="Password"
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {!isSignup && (
            <p
              className="mt-3 w-full text-sm underline text-[#0078D7] cursor-pointer"
              onClick={handleForgotPassword}
            >
              Forgot password?
            </p>
          )}

          <button
            type="submit"
            className="mt-8 w-full h-11 rounded-xl text-white bg-[#0078D7] hover:bg-[#005fa8]"
          >
            {isSignup ? "Create Admin Account" : "Login"}
          </button>

          {/* Switch */}
          <p className="text-sm text-gray-600 mt-4">
            {isSignup ? (
              <>
                Already admin?{" "}
                <span
                  className="text-[#0078D7] cursor-pointer"
                  onClick={() => setIsSignup(false)}
                >
                  Sign in
                </span>
              </>
            ) : (
              <>
                Need admin access?{" "}
                <span
                  className="text-[#0078D7] cursor-pointer"
                  onClick={() => setIsSignup(true)}
                >
                  Sign up
                </span>
              </>
            )}
          </p>

          {/* Other logins */}
          <p className="mt-6 text-sm text-gray-500">
            Not an admin?{" "}
            <a href="/doctor/login" className="text-[#0078D7] underline">
              Doctor Login
            </a>{" "}
            |{" "}
            <a href="/user/login" className="text-[#0078D7] underline">
              User Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
