"use client";

import { LoadingButton } from "@/components/loading-button";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export function LogoutEverywhereButton() {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleLogoutEverywhere() {
    setLoading(true);

    const {error} = await authClient.revokeSessions();
    setLoading(false);

    if (error) {
      // Handle error (e.g., show a notification)
      toast.error(error.message || "Failed to log out everywhere");
    } else {
      // Optionally, show a success message
      // Redirect to login page or refresh the current page
      toast.success("Logged out from all sessions successfully");
      router.push("/login");
    }
  }

  return (
    <LoadingButton
      variant="destructive"
      onClick={handleLogoutEverywhere}
      loading={loading}
      className="w-full"
    >
      Log out everywhere
    </LoadingButton>
  );
}