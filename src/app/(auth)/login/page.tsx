import Link from "next/link";
import { Layers3 } from "lucide-react";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="auth-page">
      <Link href="/" className="auth-brand"><span><Layers3 size={19} /></span> taskflow</Link>
      <section className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Log in to your workspace</h1>
        <p className="auth-description">Pick up where you left off and keep your projects moving.</p>
        <AuthForm mode="login" />
        <p className="auth-switch">New to TaskFlow? <Link href="/register">Create an account</Link></p>
      </section>
      <p className="auth-footnote">A little more focus. A lot less follow-up.</p>
    </main>
  );
}
