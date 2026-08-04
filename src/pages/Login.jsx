import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Form";
import { AuthShell, ErrorBanner } from "@/pages/Signup";

import api from "@/services/api";
import { useAuth } from "@/components/auth/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const [form, setForm] = useState({
    email: location.state?.verifiedEmail || "",
    password: "",
    remember: true,
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const set = (key) => (e) =>
    setForm({
      ...form,
      [key]:
        e.target.type === "checkbox"
          ? e.target.checked
          : e.target.value,
    });

  const submit = async (ev) => {
    ev.preventDefault();

    setServerError("");

    const validation = {};

    if (!form.email.trim())
      validation.email = "Email is required";

    if (!form.password)
      validation.password = "Password is required";

    setErrors(validation);

    if (Object.keys(validation).length > 0) return;

    try {
      const res = await api.post("/login", {
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      // Save user using AuthContext
      login(res.data.user);

      alert(res.data.message);

      navigate("/dashboard");

    } catch (err) {

      if (err.response?.data?.unverified) {

        localStorage.setItem(
          "email",
          form.email.trim().toLowerCase()
        );

        navigate("/verify");

        return;
      }

      setServerError(
        err.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to access your MHTECHIN client portal."
    >
      <form onSubmit={submit} className="space-y-4">

        {serverError && (
          <ErrorBanner text={serverError} />
        )}

        <Input
          label="Email"
          type="email"
          placeholder="jane@company.com"
          value={form.email}
          onChange={set("email")}
          error={errors.email}
          icon={<Mail size={16} />}
        />

        <Input
          label="Password"
          type="password"
          placeholder="Your password"
          value={form.password}
          onChange={set("password")}
          error={errors.password}
          icon={<Lock size={16} />}
        />

        <div className="flex items-center justify-between">

          <Checkbox
            id="remember"
            label="Remember me"
            checked={form.remember}
            onChange={set("remember")}
          />

          <button
            type="button"
            className="text-sm font-medium text-primary-600 hover:underline"
          >
            Forgot Password?
          </button>

        </div>

        <Button
          type="submit"
          className="w-full"
          size="lg"
          rightIcon={<ArrowRight size={18} />}
        >
          Login
        </Button>

      </form>

      <p className="mt-6 text-center text-sm text-sub">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="font-medium text-primary-600 hover:underline"
        >
          Sign up
        </Link>
      </p>

    </AuthShell>
  );
}