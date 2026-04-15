import { Metadata } from 'next';
import { auth, currentUser } from '@clerk/nextjs/server';
import { Providers } from '@/components/providers';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Dashboard | Office in Your Pocket',
  description: 'Your all-in-one virtual office platform',
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="text-gray-600">Please sign in to access your dashboard.</p>
          <Link
            href="/sign-in"
            className="mt-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-white"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/dashboard" className="text-xl font-bold text-blue-600">
                Office in Your Pocket
              </Link>
              <nav className="hidden md:flex gap-6">
                <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900">
                  Dashboard
                </Link>
                <Link href="/dashboard/services" className="text-sm text-gray-600 hover:text-gray-900">
                  Services
                </Link>
                <Link href="/dashboard/banking" className="text-sm text-gray-600 hover:text-gray-900">
                  Banking
                </Link>
                <Link href="/dashboard/billing" className="text-sm text-gray-600 hover:text-gray-900">
                  Billing
                </Link>
                <Link href="/dashboard/support" className="text-sm text-gray-600 hover:text-gray-900">
                  Support
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {user?.firstName || user?.emailAddresses[0]?.emailAddress}
              </span>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
    </div>
  );
}