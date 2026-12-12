import { Suspense } from "react";
import { getMessages } from "@/lib/messages";
import LogoutButton from "@/app/components/LogoutButton";

async function MessageCount() {
  const messages = await getMessages();
  return <p>จำนวนข้อความที่ได้รับ: {messages.length}</p>;
}

export default function DashboardPage() {
  return (
    <main className="p-8 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <LogoutButton />
      </div>
      <Suspense fallback={<p>กำลังโหลด...</p>}>
        <MessageCount />
      </Suspense>
    </main>
  );
}
