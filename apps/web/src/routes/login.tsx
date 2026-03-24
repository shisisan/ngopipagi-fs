import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import LoginForm from "@/components/signin-form";
import SignUpForm from "@/components/signup-form";

export const Route = createFileRoute("/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const [showSignIn, setShowSignIn] = useState(false);

  return showSignIn ? (
    <LoginForm onSwitchToSignUp={() => setShowSignIn(false)} />
  ) : (
    <SignUpForm onSwitchToSignIn={() => setShowSignIn(true)} />
  );
}
