import { redirect } from "next/navigation";
import { auth } from "@/../auth";
import { DashboardNavigation } from "./navigation";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-screen">
      <DashboardNavigation user={{
        name: session.user.name,
        email: session.user.email,
        role: session.user.role,
      }} />

      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-6">
          {children}
        </div>
      </main>
    </div>
  );
}
