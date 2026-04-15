import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <header className="border-b bg-white/80 backdrop-blur fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💼</span>
            <span className="text-xl font-bold text-blue-600">Office in Your Pocket</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-24">
        <section className="py-20 text-center">
          <div className="mx-auto max-w-4xl px-4">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Your Entire Office,<br className="hidden sm:block" />
              <span className="text-blue-600"> In Your Pocket</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              The all-in-one virtual office platform. Business address, AI phone agent,
              domain, email, website, fax, meetings, and more — managed from a single dashboard.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Link href="/sign-up">
                <Button size="lg">Start Free</Button>
              </Link>
              <Link href="#services">
                <Button size="lg" variant="outline">
                  View Services
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="text-center text-2xl font-bold text-gray-900">
              Everything You Need to Start a Business
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: '📍', name: 'Virtual Address', desc: 'Professional business address' },
                { icon: '📞', name: 'AI Phone Agent', desc: '24/7 AI receptionist' },
                { icon: '🌐', name: 'Domain', desc: 'Custom business domain' },
                { icon: '✉️', name: 'Business Email', desc: 'Professional email' },
                { icon: '🎨', name: 'AI Logo', desc: 'Generate your logo' },
                { icon: '🖥️', name: 'Website', desc: 'Build your site' },
                { icon: '📠', name: 'Online Fax', desc: 'Digital faxing' },
                { icon: '📅', name: 'Calendar', desc: 'Scheduling & meetings' },
                { icon: '🎙️', name: 'Meeting Recorder', desc: 'AI transcription' },
                { icon: '📄', name: 'Doc + eSign', desc: 'Storage & signatures' },
              ].map((service) => (
                <div
                  key={service.name}
                  className="rounded-lg bg-white p-6 text-center shadow-sm"
                >
                  <span className="text-3xl">{service.icon}</span>
                  <h3 className="mt-2 font-semibold text-gray-900">{service.name}</h3>
                  <p className="text-sm text-gray-500">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Simple, Transparent Pricing
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                { name: 'Starter', price: 29, features: ['Address', 'Domain', 'Email', 'Docs'] },
                { name: 'Professional', price: 79, features: ['Everything in Starter', 'AI Phone', 'Website', 'Fax', 'Meetings'], popular: true },
                { name: 'Business', price: 149, features: ['Everything in Pro', 'Team seats', 'Priority support'] },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-lg border p-6 ${plan.popular ? 'border-blue-500 bg-blue-50' : 'bg-white'}`}
                >
                  {plan.popular && (
                    <span className="rounded-full bg-blue-600 px-2 py-1 text-xs font-semibold text-white">
                      Popular
                    </span>
                  )}
                  <h3 className="mt-2 text-lg font-semibold">{plan.name}</h3>
                  <p className="mt-1 text-3xl font-bold">
                    ${plan.price}
                    <span className="text-sm font-normal text-gray-500">/mo</span>
                  </p>
                  <ul className="mt-4 space-y-2 text-left text-sm text-gray-600">
                    {plan.features.map((f) => (
                      <li key={f}>✓ {f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-900 py-20 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="text-2xl font-bold">Ready to Get Started?</h2>
            <p className="mt-2 text-gray-300">
              Set up your virtual office in minutes.
            </p>
            <div className="mt-8">
              <Link href="/sign-up">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                  Create Free Account
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500">
          © 2026 Office in Your Pocket. All rights reserved.
        </div>
      </footer>
    </div>
  );
}