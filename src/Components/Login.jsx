import { useState, useContext, useEffect } from "react";
import "../Components/Login.css";
import loginImg from "../assets/log.jpeg";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import ModeContext from "../context/modeContext";

function Login() {
    const ctx = useContext(ModeContext);
    const [mobileNum, setMobileNum] = useState("");
    const [role, setRole] = useState("");
    const [otp, setOtp] = useState("");
    const [generateOtp, setGenerateOtp] = useState(""); 
    const [loading, setLoading] = useState(false);

    const [mobileNumValidation, setMobileNumValidation] = useState("");
    const [roleValidation, setRoleValidation] = useState("");
    const [otpValidation, setOtpValidation] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        document.body.className = ctx.mode === 'dark' ? 'nav-dark' : 'nav-light';
    }, [ctx.mode]);

    const handleGenerateOtp = (e) => {
        e.preventDefault();
        const random = Math.floor(1000 + Math.random() * 9000).toString();
        setGenerateOtp(random);
        setOtp(random); 
        alert("Your OTP is : " + random);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMobileNumValidation("");
        setRoleValidation("");
        setOtpValidation("");

        let isValid = true;
        if (!mobileNum || mobileNum.length !== 10) {
            setMobileNumValidation("10 digit number is required");
            isValid = false;
        }
        if (!role) {
            setRoleValidation("Please select a role");
            isValid = false;
        }
        if (!otp || generateOtp !== otp) {
            setOtpValidation("Invalid OTP");
            isValid = false;
        }

        if (!isValid) return;

        const formData = { 
            mobileNumber: mobileNum, 
            role, 
            otp, 
            createdAt: new Date().toString() 
        };

        try {
            setLoading(true);
            const res = await fetch("https://696b1d8d624d7ddccaa04909.mockapi.io/users");
            const users = await res.json();

            const existingUser = users?.find(
                (user) => user.mobileNumber === mobileNum && user.role === role
            );

            if (existingUser) {
                toast.success("Login successfully");
                setTimeout(() => {
                    localStorage.setItem("loginData", JSON.stringify(existingUser));
                    navigate("/");
                }, 2000);
            } else {
                const response = await fetch('https://696b1d8d624d7ddccaa04909.mockapi.io/users', {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                });
                const data = await response.json();
                toast.success("Login successfully (New User)");
                setTimeout(() => {
                    localStorage.setItem("loginData", JSON.stringify(data));
                    navigate("/");
                }, 2000);
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`login-main ${ctx.mode === 'dark' ? 'login-dark' : 'login-light'}`}>
            <div className="left">
                <img className="img" src={loginImg} alt="Login" />
            </div>

            <div className="right-section">
                <form className="login-form" onSubmit={handleSubmit}>
                    <h1>Hello Again,</h1>
                    <p>Welcome back, let's get started!</p>

                    <input
                        type="text"
                        placeholder="Mobile Number"
                        maxLength={10} 
                        value={mobileNum}
                        onChange={(e) => {
                            setMobileNum(e.target.value);
                            setMobileNumValidation("");
                        }}
                    />
                    {mobileNumValidation && <p className="error">{mobileNumValidation}</p>}

                    <select 
                        value={role} 
                        onChange={(e) => {
                            setRole(e.target.value);
                            setRoleValidation("");
                        }}
                    >
                        <option value="">Select a Role</option>
                        <option value="User">User</option>
                        <option value="Admin">Admin</option>
                    </select>
                    {roleValidation && <p className="error">{roleValidation}</p>}

                    <button type="button" className="btn btn-otp" onClick={handleGenerateOtp}>
                        Generate OTP
                    </button>

                    <input
                        type="text"
                        placeholder="Enter OTP"
                        maxLength={4}
                        value={otp}
                        onChange={(e) => {
                            setOtp(e.target.value);
                            setOtpValidation("");
                        }}
                    />
                    {otpValidation && <p className="error">{otpValidation}</p>}

                    <button type="submit" className="btn btn-login" disabled={loading}>
                        {loading ? "Processing..." : "Login"}
                    </button>
                </form>
            </div>
            <ToastContainer />
        </div>
    );
}

export default Login;