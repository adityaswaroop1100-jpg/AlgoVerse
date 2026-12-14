import type { Metadata } from "next";
import { LoginView } from "@/components/auth/LoginView";

export const metadata: Metadata = {
  title: "Sign In — AlgoVerse",
  description:
    "Sign in with Google, email, or continue as a guest to learn and visualize algorithms in AlgoVerse.",
};

export default function LoginPage() {
  return <LoginView />;
}
