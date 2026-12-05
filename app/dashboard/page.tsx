import { getMessages } from '@/lib/messages';
import LogoutButton from '@/app/components/LogoutButton';

export default async function DashboardPage() {
  const messages = await getMessages();

  return (
    <main className="p-8 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <LogoutButton />
      </div>
      <p>จำนวนข้อความที่ได้รับ: {messages.length}</p>
    </main>
  );
}