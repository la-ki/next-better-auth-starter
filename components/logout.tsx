"use client";
import { authClient } from "@/lib/auth-client";
import { Button } from "./ui/button";

const Logout = () => {
  const handleLogout = async () => {
    await authClient.signOut();
  };
  return (
    <Button variant="outline" type="button" onClick={handleLogout}>
      Logout
    </Button>
  );
};

export default Logout;
