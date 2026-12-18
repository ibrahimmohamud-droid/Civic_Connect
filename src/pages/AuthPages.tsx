import { CheckCircle2, KeyRound, Lock, Mail, ShieldCheck, UserPlus } from "lucide-react";
import { PageKey } from "../types";
import { Button } from "../components/Button";

export function AuthPage({ mode, onNavigate }: { mode: "login" | "register" | "forgot-password" | "verify-email" | "reset-password"; onNavigate: (page: PageKey) => void }) {
  const content = {
    login: {
      eyebrow: "Welcome back",
      title: "Log in to your civic workspace",
      copy: "Access saved opportunities, followed politicians, tracked reports, notifications, and profile settings.",
      icon: Lock
    },
    register: {
      eyebrow: "Create account",
      title: "Register for CivicConnect",
      copy: "Simulate a modern account setup with email verification. No backend account is created in this prototype.",
      icon: UserPlus
    },
    "forgot-password": {
      eyebrow: "Password help",
      title: "Reset access securely",
      copy: "Enter your email to simulate a password reset link.",
      icon: KeyRound
    },
    "verify-email": {
      eyebrow: "Email verification",
      title: "Email verified successfully",
      copy: "Your simulated email verification is complete. You can now continue to the dashboard.",
      icon: CheckCircle2
    },
    "reset-password": {
      eyebrow: "New password",
      title: "Choose a new password",
      copy: "This form simulates a reset flow without sending credentials anywhere.",
      icon: ShieldCheck
    }
  }[mode];
  const Icon = content.icon;

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft">
        <Icon className="h-12 w-12 text-emerald-300" />
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">{content.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight">{content.title}</h1>
        <p className="mt-4 leading-7 text-slate-300">{content.copy}</p>
        {mode === "register" ? <p className="mt-6 rounded-2xl bg-white/10 p-4 text-sm font-semibold text-emerald-100">After registration: Verification email sent.</p> : null}
      </section>
      <section className="premium-card p-6">
        {mode === "verify-email" ? (
          <div className="grid min-h-96 place-items-center text-center">
            <div>
              <CheckCircle2 className="mx-auto h-16 w-16 text-civic-green" />
              <h2 className="mt-5 text-2xl font-black">Email verified successfully.</h2>
              <p className="mt-2 text-slate-600">Your CivicConnect prototype account is ready.</p>
              <Button className="mt-6" onClick={() => onNavigate("profile")}>Go to user dashboard</Button>
            </div>
          </div>
        ) : (
          <form className="grid gap-4">
            {mode === "register" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="First Name" placeholder="Manna" />
                <Field label="Last Name" placeholder="Ibrahim" />
              </div>
            ) : null}
            {mode !== "reset-password" ? <Field label="Email" placeholder="manna@example.com" icon={Mail} /> : null}
            {mode === "login" || mode === "register" || mode === "reset-password" ? <Field label={mode === "reset-password" ? "New Password" : "Password"} placeholder="Enter password" type="password" /> : null}
            {mode === "register" || mode === "reset-password" ? <Field label="Confirm Password" placeholder="Confirm password" type="password" /> : null}
            <Button onClick={() => onNavigate(mode === "register" ? "verify-email" : mode === "forgot-password" ? "reset-password" : "profile")}>
              {mode === "login" ? "Log in" : mode === "register" ? "Create account" : mode === "forgot-password" ? "Send reset link" : "Reset password"}
            </Button>
            <div className="flex flex-wrap gap-2 text-sm">
              <button type="button" className="font-bold text-civic-blue" onClick={() => onNavigate("login")}>Login</button>
              <span className="text-slate-300">/</span>
              <button type="button" className="font-bold text-civic-blue" onClick={() => onNavigate("register")}>Register</button>
              <span className="text-slate-300">/</span>
              <button type="button" className="font-bold text-civic-blue" onClick={() => onNavigate("forgot-password")}>Forgot password</button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

function Field({ label, placeholder, type = "text", icon: Icon }: { label: string; placeholder: string; type?: string; icon?: typeof Mail }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-slate-700">{label}</span>
      <div className="relative">
        {Icon ? <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /> : null}
        <input type={type} placeholder={placeholder} className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-4 outline-none focus:border-civic-blue ${Icon ? "pl-10" : "pl-4"}`} />
      </div>
    </label>
  );
}
