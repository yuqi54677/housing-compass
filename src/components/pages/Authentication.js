// src/components/pages/Authentication.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AuthForm from "../AuthForm";

export default function Authentication() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const initialMode = state?.mode ?? "signup";
  return <AuthForm initialMode={initialMode} onSuccess={() => navigate("/")} />;
}
