import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HAPI_MODELS } from '../data/models';
import { HapiPatternBand } from '../components/brand/HapiPatterns';

export const ShowroomPage: React.FC = () => {
  const [sessionType, setSessionType] = useState<'in-person' | 'virtual' | 'zoning'>('in-person');
  const [preferredModel, setPreferredModel] = useState('kenmare');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setConfirmed(true);
  };

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Showroom Hero */}
      <section className="bg-[#161F28] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="hapi-eyebrow text-[#AAA295] mb-4">Concierge Showroom</p>
              <h1 className="hapi-headline text-4xl sm:text-6xl text-[#F5F5F5]">
                Rethinking how people{' '}
                <span className="hapi-italic text-[#D9D4C8]">shop for their homes</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#D9D4C8]/85">
                Step inside a calm architectural gallery rather than a crowded sales lot. Inspect
                1:20 architectural scale models, cedar and steel wall mockups, and explore lot
                siting on our digital blueprint tables.
              </p>
              <div className="mt-8 pt-6 border-t border-[#F5F5F5]/12 grid grid-cols-2 gap-6 text-xs text-[#D9D4C8]">
                <div>
                  <span className="block uppercase tracking-[0.16em] text-[#AAA295]">Hours</span>
                  <span className="mt-1 block text-sm text-[#F5F5F5]">Tue–Sun · 10am–6pm</span>
                </div>
                <div>
                  <span className="block uppercase tracking-[0.16em] text-[#AAA295]">Concierge</span>
                  <span className="mt-1 block text-sm text-[#F5F5F5]">Private 60-Min Sessions</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/showroom-interior.jpg"
                  alt="Hapi Homes Concierge Showroom interior with architectural scale models"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Showroom Wallpaper Pattern Band per PDF p.58 & p.45 */}
      <HapiPatternBand scheme="sawdust-canvas" variant="stepped" kinetic className="h-20 sm:h-28" />

      {/* Booking + Warm Lifestyle Context */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src="/images/lifestyle-warm.jpg"
                alt="Warm timber interior living inside a Hapi Home"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-8 bg-[#D9D4C8]">
              <p className="hapi-eyebrow text-[#161F28]/65 mb-2">Included in Every Consultation</p>
              <ul className="mt-4 space-y-3 text-sm text-[#161F28]">
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#DD4223] shrink-0 mt-0.5" />
                  <span>Satellite lot setback &amp; crane access pre-check for your parcel</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#DD4223] shrink-0 mt-0.5" />
                  <span>Hands-on material sample box (Graphite, Light Sand, Sawdust &amp; Cedar)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#DD4223] shrink-0 mt-0.5" />
                  <span>Fixed-price turnkey schedule targeting 12-week delivery</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#D9D4C8]/35 p-8 sm:p-10">
            {confirmed ? (
              <div className="space-y-5 py-6">
                <span className="hapi-eyebrow text-[#DD4223]">Appointment Confirmed</span>
                <h2 className="hapi-headline text-3xl text-[#161F28]">
                  We look forward to{' '}
                  <span className="hapi-italic">welcoming you, {name}</span>
                </h2>
                <p className="text-sm leading-relaxed text-[#161F28]/80">
                  Our architectural concierge team has reserved your{' '}
                  <strong>
                    {sessionType === 'in-person'
                      ? 'Private Showroom Walkthrough'
                      : sessionType === 'virtual'
                        ? 'Live Digital Configurator Session'
                        : 'Site Zoning & Feasibility Review'}
                  </strong>{' '}
                  focused on the <strong className="capitalize">{preferredModel}</strong> model and
                  sent calendar details to <strong>{email}</strong>.
                </p>
                <div className="pt-4 flex flex-wrap gap-4">
                  <Link
                    to={`/configurator?model=${preferredModel}`}
                    className="inline-flex items-center gap-2 bg-[#161F28] text-[#F5F5F5] px-5 py-3 text-xs uppercase tracking-[0.14em] hover:bg-[#DD4223] transition-colors"
                  >
                    <span>Pre-Configure Before Visiting</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirmed(false)}
                    className="text-xs uppercase tracking-[0.14em] text-[#161F28]/70 hover:text-[#161F28] cursor-pointer"
                  >
                    Book Another Session
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBook} className="space-y-6">
                <div>
                  <span className="hapi-eyebrow text-[#161F28]/65">Schedule a Consultation</span>
                  <h2 className="mt-2 hapi-headline text-2xl sm:text-3xl text-[#161F28]">
                    Reserve your private{' '}
                    <span className="hapi-italic">concierge session</span>
                  </h2>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#161F28]/70 mb-2">
                    Session Format
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'in-person', label: 'Showroom Visit' },
                      { id: 'virtual', label: 'Virtual Studio' },
                      { id: 'zoning', label: 'Site Feasibility' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSessionType(opt.id as typeof sessionType)}
                        className={`py-2.5 px-3 text-xs font-medium transition-colors cursor-pointer ${
                          sessionType === opt.id
                            ? 'bg-[#161F28] text-[#F5F5F5]'
                            : 'bg-[#F5F5F5] text-[#161F28] hover:bg-[#D9D4C8]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#161F28]/70 mb-2">
                    Primary Model of Interest
                  </label>
                  <select
                    value={preferredModel}
                    onChange={(e) => setPreferredModel(e.target.value)}
                    className="w-full bg-[#F5F5F5] border border-[#161F28]/20 px-4 py-3 text-sm text-[#161F28] focus:outline-none focus:border-[#DD4223]"
                  >
                    {HAPI_MODELS.map((m) => (
                      <option key={m.slug} value={m.slug}>
                        {m.name} — {m.sqft} sq ft · {m.bedrooms} Bed ({m.roofProfile})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#161F28]/70 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Mary O'Brien"
                      className="w-full bg-[#F5F5F5] border border-[#161F28]/20 px-4 py-3 text-sm text-[#161F28] placeholder:text-[#161F28]/50 focus:outline-none focus:border-[#DD4223]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#161F28]/70 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="mary@example.com"
                      className="w-full bg-[#F5F5F5] border border-[#161F28]/20 px-4 py-3 text-sm text-[#161F28] placeholder:text-[#161F28]/50 focus:outline-none focus:border-[#DD4223]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#161F28]/70 mb-2">
                    Preferred Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#F5F5F5] border border-[#161F28]/20 px-4 py-3 text-sm text-[#161F28] focus:outline-none focus:border-[#DD4223]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#161F28] text-[#F5F5F5] py-3.5 text-sm font-medium uppercase tracking-[0.14em] hover:bg-[#DD4223] transition-colors cursor-pointer"
                >
                  Confirm Concierge Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
