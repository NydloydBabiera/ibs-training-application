"use client";

import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useLoadingStore } from "@/lib/stores/useLoadingStore";
import { useNotificationStore } from "@/lib/stores/useNotificationStore";
import { login } from "@/services/auth.service";
import Button from "@/ui/Button";
import InputField from "@/ui/InputField";
import SectionLayout from "@/ui/SectionLayout";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const showNotification = useNotificationStore(
    (state) => state.showNotification,
  );
  const { startLoading, stopLoading } = useLoadingStore();
  const setUser = useAuthStore.getState().setUser;
  const router = useRouter();

  const handleLogin = async () => {
    startLoading("Logging in...");
    try {
      setLoading(true);

      const data = await login({ email, password });

      console.log("Login successful:", data);

      if (data.token) {
        document.cookie = `token=${data.token}; path=/; max-age=86400; SameSite=Lax`;

        setUser({
          id: data.id,
          name: data.user.name,
          email: data.user.email,
          roles: data.roles,
        });

        showNotification(data.message, "success");
        router.push("/tutorials");
      } else {
        showNotification("No token received", "error");
      }
    } catch (err: any) {
      console.log("error");
      showNotification(err.response?.data?.message || "Login error", "error");
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const leftSection = (
    <div>
      <h1 className="title">Invision Training Application</h1>
      <p className="sub-heading">Create and share your training manuals here</p>
    </div>
  );

  const rightSection = (
    <div className="card">
      <h2 className="heading">Sign in your account</h2>

      <div className="forms">
        <InputField
          type="email"
          placeholder="Enter your email"
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          type="password"
          placeholder="Enter your password"
          className="input-field"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          className="btn-primary w-full"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </div>
    </div>
  );

  return (
    <div>
      <SectionLayout left={leftSection} right={rightSection} />
    </div>
  );
}
