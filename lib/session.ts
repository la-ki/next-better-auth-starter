import { headers } from "next/headers";
import { auth } from "./auth";
import { cache } from "react";

export const getServerSession = cache(async () => {
  "use server";
  return await auth.api.getSession({
    headers: await headers(),
  });
});
