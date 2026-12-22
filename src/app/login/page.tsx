"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CustomerShell } from "@/components/CustomerShell";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim().length >= 10) setOtpSent(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim().length >= 4) router.push("/");
  };

  return (
    <CustomerShell>
      <div className="mx-auto max-w-md rounded-2xl border border-brand-border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-extrabold text-brand-text">
          {otpSent ? "Verify OTP" : "Sign In"}
        </h1>
        <p className="mt-1 text-sm text-brand-muted">
          {otpSent
            ? `Enter the 4-digit code sent to ${phone}`
            : "Enter your mobile number to continue"}
        </p>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="mt-6 space-y-4">
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+92 300 1234567"
              className="w-full rounded-xl border border-brand-border p-3 text-sm focus:border-brand-primary focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-brand-primary py-3 text-sm font-bold text-white hover:bg-red-700"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="mt-6 space-y-4">
            <input
              type="text"
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP (e.g. 1234)"
              className="w-full rounded-xl border border-brand-border p-3 text-center text-lg font-bold tracking-widest focus:border-brand-primary focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-brand-primary py-3 text-sm font-bold text-white hover:bg-red-700"
            >
              Verify &amp; Continue
            </button>
          </form>
        )}
      </div>
    </CustomerShell>
  );
}
