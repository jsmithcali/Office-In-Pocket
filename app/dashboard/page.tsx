import { Metadata } from 'next';
import { auth, currentUser } from '@clerk/nextjs/server';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Dashboard | Office in Your Pocket',
};

const SERVICES = [
  {
    id: 'address',
    name: 'Virtual Address',
    description: 'A professional business address for mail and packages',
    icon: '📍',
    status: 'Not Active',
    price: '$29/mo',
  },
  {
    id: 'phone',
    name: 'AI Phone Agent',
    description: '24/7 AI-powered receptionist and call handling',
    icon: '📞',
    status: 'Not Active',
    price: '$49/mo',
  },
  {
    id: 'domain',
    name: 'Business Domain',
    description: 'Register your custom domain',
    icon: '🌐',
    status: 'Not Active',
    price: '$15/yr',
  },
  {
    id: 'logo',
    name: 'AI Logo',
    description: 'Generate a professional business logo',
    icon: '🎨',
    status: 'Not Active',
    price: '$10/mo',
  },
  {
    id: 'email',
    name: 'Business Email',
    description: 'Professional email with your domain',
    icon: '✉️',
    status: 'Not Active',
    price: '$7/user/mo',
  },
  {
    id: 'website',
    name: 'Website Builder',
    description: 'Build your business website',
    icon: '🖥️',
    status: 'Not Active',
    price: '$15/mo',
  },
  {
    id: 'fax',
    name: 'Online Fax',
    description: 'Send and receive faxes digitally',
    icon: '📠',
    status: 'Not Active',
    price: '$10/mo',
  },
  {
    id: 'meeting',
    name: 'Meeting Recorder',
    description: 'AI-powered meeting transcription',
    icon: '🎙️',
    status: 'Not Active',
    price: '$15/user/mo',
  },
  {
    id: 'calendar',
    name: 'Calendar & Meetings',
    description: 'Scheduling and video meetings',
    icon: '📅',
    status: 'Not Active',
    price: '$15/mo',
  },
  {
    id: 'docs',
    name: 'Doc Storage + eSign',
    description: 'Document storage with electronic signatures',
    icon: '📄',
    status: 'Not Active',
    price: '$15/mo',
  },
  {
    id: 'banking',
    name: 'Business Checking',
    description: 'Embedded business checking with debit card',
    icon: '🏦',
    status: 'Not Active',
    price: 'Free',
  },
  {
    id: 'credit',
    name: 'Business Credit Builder',
    description: 'Build business credit with every transaction',
    icon: '💳',
    status: 'Not Active',
    price: 'Free',
  },
];

export default async function DashboardPage() {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Please Sign In</h1>
          <p className="text-gray-600 mt-2">Access your dashboard by signing in.</p>
          <Link href="/sign-in" className="mt-4 inline-block">
            <Button>Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.firstName || 'User'}!
        </h1>
        <p className="text-gray-600 mt-1">
          Manage all your business services in one place.
        </p>
      </div>

      <div className="mb-8 rounded-lg bg-blue-50 p-6">
        <h2 className="text-lg font-semibold text-blue-900">Quick Start</h2>
        <p className="text-blue-700 mt-1">
          Get your business up and running in minutes. Choose your plan and add services.
        </p>
        <div className="mt-4 flex gap-4">
          <Link href="/dashboard/services">
            <Button variant="default">Browse Services</Button>
          </Link>
          <Link href="/dashboard/billing">
            <Button variant="outline">Upgrade Plan</Button>
          </Link>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-4 text-xl font-semibold text-gray-900">Your Services</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="rounded-lg border bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{service.icon}</span>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{service.name}</h3>
                  <p className="text-sm text-gray-500">{service.description}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm text-gray-500">{service.price}</span>
                    <span
                      className={`text-xs ${service.status === 'Active' ? 'text-green-600' : 'text-gray-400'}`}
                    >
                      {service.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-white p-6">
          <h3 className="mb-4 font-semibold text-gray-900">Current Plan</h3>
          <p className="text-gray-600">You are on the Free plan.</p>
          <Link href="/dashboard/billing" className="mt-4 inline-block">
            <Button size="sm">Upgrade to Starter</Button>
          </Link>
        </div>
        <div className="rounded-lg border bg-white p-6">
          <h3 className="mb-4 font-semibold text-gray-900">Need Help?</h3>
          <p className="text-gray-600">Our AI support is available 24/7.</p>
          <Link href="/dashboard/support" className="mt-4 inline-block">
            <Button size="sm" variant="outline">
              Contact Support
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}