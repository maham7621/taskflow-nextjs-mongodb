import Link from "next/link";
import { Layers3 } from "lucide-react";
import AuthForm from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <main className="auth-page">
      <Link href="/" className="auth-brand"><span><Layers3 size={19} /></span> taskflow</Link>
      <section className="auth-card">
        <p className="eyebrow">Get started</p>
        <h1>Create your account</h1>
        <p className="auth-description">Make room for the work that matters.</p>
        <AuthForm mode="register" />
        <p className="auth-switch">Already have an account? <Link href="/login">Log in</Link></p>
      </section>
      <p className="auth-footnote">A little more focus. A lot less follow-up.</p>
    </main>
  );
}
