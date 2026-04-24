import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axiosClient from "../api/axiosClient";
import AuthForm from "../components/AuthForm";
import useAuth from "../hooks/useAuth";

const LoginPage = () => {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!values.email.trim()) {
      nextErrors.email = "Email is required";
    }
    if (!values.password.trim()) {
      nextErrors.password = "Password is required";
    }
    return nextErrors;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const { data } = await axiosClient.post("/auth/login", values);
      login(data);
      navigate(from, { replace: true });
    } catch (error) {
      setErrors({
        password: error.response?.data?.message || "Login failed. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Welcome back"
      subtitle="Sign in to manage your profile and bookings securely."
      values={values}
      errors={errors}
      loading={loading}
      onChange={onChange}
      onSubmit={onSubmit}
      submitLabel="Login"
      footer={
        <>
          New here? <Link to="/signup" className="text-accent underline">Create an account</Link>
        </>
      }
    />
  );
};

export default LoginPage;
