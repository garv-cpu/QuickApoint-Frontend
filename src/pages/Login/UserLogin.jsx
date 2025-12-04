import React, { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { auth, googleProvider, db } from "../../utils/firebase";
import {
    signInWithEmailAndPassword,
    signInWithPopup,
    createUserWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api, { setAuthToken, setUserRole } from "../../components/admin-dashboard/api";

const UserLogin = () => {
    const [isSignup, setIsSignup] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function afterLogin(cred) {
        const token = await cred.user.getIdToken();

        setAuthToken(token);
        setUserRole("user");

        localStorage.setItem("token", token);
        localStorage.setItem("role", "user");

        await setDoc(doc(db, "users", cred.user.uid), { role: "user" }, { merge: true });
    }

    const handleGoogleLogin = async () => {
        try {
            setLoading(true);

            const cred = await signInWithPopup(auth, googleProvider);
            await afterLogin(cred);

            toast.success("Logged in!");
            navigate("/user/dashboard");
        } catch (err) {
            toast.error(err.message);
        }
        setLoading(false);
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const cred = await signInWithEmailAndPassword(auth, email, password);
            await afterLogin(cred);

            toast.success("Login successful!");
            navigate("/user/dashboard");
        } catch (err) {
            toast.error(err.message);
        }
        setLoading(false);
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const cred = await createUserWithEmailAndPassword(auth, email, password);
            await afterLogin(cred);

            toast.success("Account created!");
            navigate("/user/dashboard");
        } catch (err) {
            toast.error(err.message);
        }
        setLoading(false);
    };


    return (
        <div className="flex h-screen w-full bg-gradient-to-br from-[#0078D7] to-[#00A2FF]">
            <div className="hidden md:flex w-1/2 items-center justify-center p-10">
                <img className="w-[80%]" src="/user_illlus.svg" alt="User" />
            </div>

            <div className="w-full md:w-1/2 bg-white rounded-l-3xl flex items-center justify-center px-8 md:px-16">
                <form
                    className="md:w-96 w-full flex flex-col items-center"
                    onSubmit={isSignup ? handleSignup : handleLogin}
                >
                    <img src="/quick_apoint_logo_no_padding.png" className="w-14 h-14 mb-4" />

                    <h2 className="text-3xl font-bold text-gray-900">
                        {isSignup ? "Create Account" : "User Login"}
                    </h2>

                    {/* Google Login */}
                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        disabled={loading}
                        className="w-full mt-8 bg-gray-100 flex items-center justify-center h-12 rounded-xl"
                    >
                        <img
                            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleLogo.svg"
                            className="mr-2"
                        />
                    </button>

                    <div className="flex items-center gap-4 w-full my-5">
                        <div className="w-full h-px bg-gray-300" />
                        <p className="text-sm text-gray-500">or</p>
                        <div className="w-full h-px bg-gray-300" />
                    </div>

                    <div className="flex items-center w-full h-12 border border-gray-300 rounded-xl px-4 gap-2">
                        <Mail className="text-gray-400 size-4" />
                        <input
                            type="email"
                            placeholder="Email"
                            required
                            className="w-full bg-transparent text-sm outline-none"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center w-full h-12 border border-gray-300 rounded-xl px-4 gap-2 mt-4">
                        <Lock className="text-gray-400 size-4" />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            className="w-full bg-transparent text-sm outline-none"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-8 w-full h-11 rounded-xl bg-[#0078D7] hover:bg-[#005fa8] text-white"
                    >
                        {loading ? "Please wait..." : isSignup ? "Signup" : "Login"}
                    </button>

                    <p className="mt-6 text-sm text-gray-500">
                        {isSignup ? "Already have an account?" : "New User?"}{" "}
                        <button onClick={() => setIsSignup(!isSignup)} type="button" className="text-[#0078D7] underline">
                            {isSignup ? "Login here" : "Create an account"}
                        </button>
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        Doctor? <a href="/doctor/login" className="text-[#0078D7] underline">Login Here</a>
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        Admin? <a href="/admin-login" className="text-[#0078D7] underline">Login Here</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default UserLogin;
