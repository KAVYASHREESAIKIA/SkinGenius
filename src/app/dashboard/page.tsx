import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import DashboardClient from "@/components/DashboardClient";

export default async function DashboardPage() {
    const session = await auth();

    if (!session?.user?.email) {
        redirect("/login");
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: {
            reports: {
                orderBy: { createdAt: 'desc' },
                take: 1
            }
        }
    });

    if (!user) {
        redirect("/login"); // Should not happen
    }

    const initialReport = user.reports[0] || null;

    return (
        <div className="min-h-screen bg-slate-50">
            <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-cyan-600">
                    SkinGenius
                </h1>
                <div className="flex items-center gap-4">
                    <span className="text-slate-600">Hello, {user.name}</span>
                    <form action={async () => {
                        'use server';
                        const { signOut } = await import('@/auth');
                        await signOut();
                    }}>
                        <button className="text-sm text-red-500 hover:text-red-700 font-medium">Sign Out</button>
                    </form>
                </div>
            </nav>

            <main className="container mx-auto p-6 max-w-6xl">
                <DashboardClient
                    user={{ age: user.age, gender: user.gender }}
                    initialReport={initialReport ? initialReport.aiResponse : null}
                />
            </main>
        </div>
    );
}
