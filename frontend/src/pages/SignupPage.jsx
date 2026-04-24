import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axiosClient from "../api/axiosClient";
import AuthForm from "../components/AuthForm";
import useAuth from "../hooks/useAuth";

const SignupPage = () => {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters";
    }
    if (!values.email.trim()) {
      nextErrors.email = "Email is required";
    }
    if (!values.password.trim() || values.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters";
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
      const { data } = await axiosClient.post("/auth/register", values);
      login(data);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setErrors({
        email: error.response?.data?.message || "Signup failed. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Create your account"
      subtitle="Start with a secure workspace and role-aware access."
      includeName
      values={values}
      errors={errors}
      loading={loading}
      onChange={onChange}
      onSubmit={onSubmit}
      submitLabel="Create account"
      footer={
        <>
          Already have an account? <Link to="/login" className="text-accent underline">Login</Link>
        </>
      }
    />
  );
};

export default SignupPage;
