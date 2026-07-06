import React, { useState } from "react";
import API from "../services/api";
import "./LoginModal.css";

function LoginModal({ onClose, onLoginSuccess }) {

    const [isRegister, setIsRegister] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        companyName: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,}$/;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        // Register Validation

        if (isRegister) {

            if (!passwordRegex.test(formData.password)) {

                alert(
                    "Password must contain:\n\n" +
                    "✔ 8 Characters\n" +
                    "✔ 1 Uppercase\n" +
                    "✔ 1 Lowercase\n" +
                    "✔ 1 Number\n" +
                    "✔ 1 Special Character"
                );

                return;
            }

            if (formData.password !== formData.confirmPassword) {
                alert("Confirm Password does not match");
                return;
            }

        }

        try {

            const url = isRegister
                ? "/auth/register"
                : "/auth/login";

            const res = await API.post(url, formData);

            if (isRegister) {

                alert("Registration Successful");

                setIsRegister(false);

                setFormData({
                    name: "",
                    companyName: "",
                    phone: "",
                    email: "",
                    password: "",
                    confirmPassword: ""
                });

                return;
            }

            localStorage.setItem("token", res.data.token);

            if (res.data.user) {

                localStorage.setItem("userName", res.data.user.name);

                localStorage.setItem(
                    "companyName",
                    res.data.user.companyName
                );

            }

            onLoginSuccess();

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Server Error"
            );

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal-box">

                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    ✖
                </button>

                <h2>
                    {isRegister ? "Create Account" : "Login"}
                </h2>

                <form onSubmit={handleSubmit}>

                    {isRegister && (

                        <>

                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="companyName"
                                placeholder="Company Name"
                                value={formData.companyName}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />

                        </>

                    )}

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    {isRegister && (

                        <input
                            type={showPassword ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />

                    )}

                    <div
                        style={{
                            cursor: "pointer",
                            color: "#0d6efd",
                            marginBottom: "10px",
                            fontSize: "14px"
                        }}
                        onClick={() =>
                            setShowPassword(!showPassword)
                        }
                    >
                        {showPassword
                            ? "🙈 Hide Password"
                            : "👁 Show Password"}
                    </div>

                    {isRegister &&
                        formData.password !== "" && (

                            <small
                                style={{
                                    color: passwordRegex.test(
                                        formData.password
                                    )
                                        ? "green"
                                        : "red"
                                }}
                            >
                                {passwordRegex.test(
                                    formData.password
                                )
                                    ? "✅ Strong Password"
                                    : "❌ Password should contain Uppercase, Lowercase, Number & Special Character"}
                            </small>

                        )}

                    <button type="submit">

                        {isRegister
                            ? "Register"
                            : "Login"}

                    </button>

                </form>

                <p>

                    {isRegister ? (

                        <>
                            Already have an account?

                            <span
                                className="link"
                                onClick={() =>
                                    setIsRegister(false)
                                }
                            >
                                {" "}
                                Login
                            </span>

                        </>

                    ) : (

                        <>

                            Don't have an account?

                            <span
                                className="link"
                                onClick={() =>
                                    setIsRegister(true)
                                }
                            >
                                {" "}
                                Register
                            </span>

                        </>

                    )}

                </p>

            </div>

        </div>

    );

}

export default LoginModal;