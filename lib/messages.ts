export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}
// เก็บใน memory ไปก่อน — Week 9 จะเปลี่ยนเป็น PostgreSQL + Prisma
const messages: ContactMessage[] = [
  {
    id: "11111111",
    name: "kkkkkkkk",
    email: "fffffff",
    message: "สวัสดี",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "kkkkkkkk",
    email: "fffffff",
    message: "สวัสดี",
    createdAt: new Date().toISOString(),
  },
];
export function addMessage(data: Omit<ContactMessage, "id" | "createdAt">) {
  const item: ContactMessage = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...data,
  };
  messages.push(item);
  return item;
}
export function getMessages() {
  return messages;
}
export function updateMessage(id: string, updates: Partial<ContactMessage>) {
  const index = messages.findIndex((m) => m.id === id);
  if (index === -1) return null;
  messages[index] = { ...messages[index], ...updates };
  return messages[index];
}
export function deleteMessage(id: string) {
  const index = messages.findIndex((m) => m.id === id);
  if (index === -1) return false;
  messages.splice(index, 1);
  return true;
}
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

