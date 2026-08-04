import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, RefreshCw, Mail } from "lucide-react";

import api from "@/services/api";

import { RedirectIfAuthed } from "@/components/auth/RouteGuards";
import Button from "@/components/ui/Button";
import { AuthShell, ErrorBanner } from "@/pages/Signup";

export default function EmailVerification() {
  const navigate = useNavigate();
  const location = useLocation();

  const email =
    location.state?.email ||
    localStorage.getItem("email") ||
    "";

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const inputs = useRef([]);

  const setDigit = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const updated = [...digits];
    updated[index] = value;

    setDigits(updated);

    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const onKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const onPaste = (e) => {
    e.preventDefault();

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pasted) return;

    const updated = pasted.split("");

    while (updated.length < 6) {
      updated.push("");
    }

    setDigits(updated);

    inputs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const submit = async (e) => {
    e.preventDefault();

    setError("");
    setInfo("");

    const otp = digits.join("").trim();

    console.log("========== VERIFY ==========");
    console.log("Email:", email);
    console.log("OTP:", otp);
    console.log("Digits:", digits);
    console.log("============================");

    if (!email) {
      setError("Email not found. Please register again.");
      return;
    }

    if (otp.length !== 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/verify", {
        email: email.trim().toLowerCase(),
        otp,
      });

      console.log("Server Response:", res.data);

      setInfo(res.data.message);

      localStorage.removeItem("email");

      setTimeout(() => {
        navigate("/login", {
          state: {
            verifiedEmail: email,
          },
        });
      }, 1000);

    } catch (err) {

      console.log("Verification Error:", err.response?.data);

      setError(
        err.response?.data?.message ||
        "Verification failed."
      );

    } finally {
      setLoading(false);
    }
  };

  const resend = () => {
    setInfo("");
    setError(
      "Resend OTP is not implemented yet."
    );
  };

  return (
    <RedirectIfAuthed>
      <AuthShell
        title="Verify your email"
        subtitle={`Enter the 6-digit verification code sent to ${
          email || "your email"
        }`}
      >
        <form onSubmit={submit} className="space-y-5">

          {error && <ErrorBanner text={error} />}

          {info && (
            <div className="flex items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-4 py-3 text-sm text-primary-700">
              <Mail size={16} />
              {info}
            </div>
          )}

          <div
            className="flex justify-between gap-2"
            onPaste={onPaste}
          >
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputs.current[index] = el)}
                value={digit}
                onChange={(e) =>
                  setDigit(index, e.target.value)
                }
                onKeyDown={(e) =>
                  onKeyDown(index, e)
                }
                inputMode="numeric"
                maxLength={1}
                className="h-14 w-12 rounded-lg border border-gray-300 text-center text-xl font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            ))}
          </div>

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={loading}
            rightIcon={<ArrowRight size={18} />}
          >
            {loading ? "Verifying..." : "Verify Email"}
          </Button>

        </form>

        <div className="mt-6 flex items-center justify-between text-sm">

          <Link
            to="/signup"
            className="text-gray-500 hover:text-black"
          >
            Back to Signup
          </Link>

          <button
            onClick={resend}
            className="flex items-center gap-1 font-medium text-blue-600 hover:underline"
          >
            <RefreshCw size={14} />
            Resend Code
          </button>

        </div>
      </AuthShell>
    </RedirectIfAuthed>
  );
}