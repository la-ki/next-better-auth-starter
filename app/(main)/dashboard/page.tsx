import { EmailVerificationAlert } from "@/components/email-verification-alert";
import Logout from "@/components/logout";
import { getServerSession } from "@/lib/session";
import { unauthorized } from "next/navigation";
import { ProfileInformation } from "./profile-information";

export default async function DashboardPage() {
  const session = await getServerSession();
  const user = session?.user;

  if (!user) {
    unauthorized();
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s your account overview.
          </p>
        </div>
        {/* TODO: Use actual user data */}
        {
          !user.emailVerified && <EmailVerificationAlert />
        }
        <ProfileInformation user={user} />
      </div>
    </main>
  );
}
