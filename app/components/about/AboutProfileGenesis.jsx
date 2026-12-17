'use client';

import Image from 'next/image';
import { History, Building2, Phone, Mail, Users } from 'lucide-react';

const GROUP_GOVERNANCE_DIRECTORY = [
  {
    no: 1,
    companyName: 'AIMS Sales And Service Pvt. Ltd.',
    designation: 'Director',
    members: [
      {
        sr: 1,
        name: 'Patel Apurv Kamalkumar',
        contact: '9913478044',
        email: 'apurv@aimsinfrasolutions.com',
      },
      {
        sr: 2,
        name: 'Patel Jayeshkumar Manilal',
        contact: '9825008087',
        email: 'jayeshpatelamrut@yahoo.com',
      },
    ],
  },
  {
    no: 2,
    companyName: 'Amrut Quarry',
    designation: 'Partner',
    members: [
      {
        sr: 1,
        name: 'Patel Apurv Kamalkumar',
        contact: '9913478044',
        email: 'apurv@aimsinfrasolutions.com',
      },
      {
        sr: 2,
        name: 'Patel Jayeshkumar Manilal',
        contact: '9825008087',
        email: 'jayeshpatelamrut@yahoo.com',
      },
      {
        sr: 3,
        name: 'Patel Kamalkumar Prabhudas',
        contact: '6353267727',
        email: 'asspltd@yahoo.com',
      },
      {
        sr: 4,
        name: 'Patel Grathit Jayeshkumar',
        contact: '6353534685',
        email: 'grathit@aimsinfrasolutions.com',
      },
    ],
  },
  {
    no: 3,
    companyName: 'AIMS Corporation',
    designation: 'Partner',
    members: [
      {
        sr: 1,
        name: 'Patel Apurv Kamalkumar',
        contact: '9913478044',
        email: 'apurv@aimsinfrasolutions.com',
      },
      {
        sr: 2,
        name: 'Patel Jayeshkumar Manilal',
        contact: '9825008087',
        email: 'jayeshpatelamrut@yahoo.com',
      },
      {
        sr: 3,
        name: 'Patel Kamalkumar Prabhudas',
        contact: '6353267727',
        email: 'asspltd@yahoo.com',
      },
      {
        sr: 4,
        name: 'Patel Grathit Jayeshkumar',
        contact: '6353534685',
        email: 'grathit@aimsinfrasolutions.com',
      },
    ],
  },
  {
    no: 4,
    companyName: 'AIMS Aggregate',
    designation: 'Partner',
    members: [
      {
        sr: 1,
        name: 'Patel Apurv Kamalkumar',
        contact: '9913478044',
        email: 'apurv@aimsinfrasolutions.com',
      },
      {
        sr: 2,
        name: 'Patel Grathit Jayeshkumar',
        contact: '6353534685',
        email: 'grathit@aimsinfrasolutions.com',
      },
    ],
  },
  {
    no: 5,
    companyName: 'AEON Infrasolutions LLP',
    designation: 'Partner',
    members: [
      {
        sr: 1,
        name: 'Patel Kamalkumar Prabhudas',
        contact: '6353267727',
        email: 'asspltd@yahoo.com',
      },
      {
        sr: 2,
        name: 'Patel Grathit Jayeshkumar',
        contact: '6353534685',
        email: 'grathit@aimsinfrasolutions.com',
      },
      {
        sr: 3,
        name: 'Patel Rohitkumar',
        contact: '9925065327',
        email: 'Rohit@aimsinfrasolutions.com',
      },
    ],
  },
];

export default function AboutProfileGenesis() {
  return (
    <section id="overview" className="relative py-12 sm:py-16 bg-white text-slate-800 overflow-hidden border-b border-slate-100 scroll-mt-28">
      {/* Subtle ambient light radiance */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Eyebrow & Headline - Pro Scaled Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#F1B030]/40 text-[#0B2545] text-xs font-mono font-bold tracking-wider uppercase mb-3 shadow-sm">
            <History className="w-3.5 h-3.5 text-[#F1B030]" />
            <span>COMPANY HISTORY // CORPORATE GENESIS SINCE 1986</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight text-[#0B2545] leading-tight mb-3">
            Building Gujarat’s <span className="text-[#F1B030]">Industrial Reliability</span> for Over 38 Years.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Founded in Ahmedabad in 1986 by Kamal Kumar Patel and Jayesh Kumar Patel, AIMS Group has evolved into Gujarat’s premier multi-franchise industrial machinery and lubrication conglomerate.
          </p>
        </div>

        {/* Narrative & Group Promoters Photograph */}
        <div id="heritage" className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-10 pb-10 border-b border-slate-200/80 scroll-mt-28">
          
          {/* Promoters & Founders Group Portrait */}
          <div className="lg:col-span-5">
            <div className="relative rounded-md overflow-hidden border-2 border-slate-200/90 ring-4 ring-amber-100/70 shadow-xl bg-slate-100">
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src="/images/aims-promoters-founders.jpg"
                  alt="AIMS Group Promoters — Grathit Patel, Jayeshkumar Patel, Kamalkumar Patel, and Apurv Patel"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="bg-[#0B2545] px-4 py-2.5 flex items-center justify-between gap-2 text-white">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F1B030] block">
                    AIMS Group Promoters
                  </span>
                  <span className="text-[11px] text-slate-200 truncate block">
                    Grathit, Jayeshkumar, Kamalkumar &amp; Apurv Patel
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F1B030] text-[#0B2545] text-[10px] font-mono font-bold uppercase shrink-0">
                  Est. 1986
                </span>
              </div>
            </div>
          </div>

          {/* Core Profile Narrative */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-3">
            <h3 className="text-lg sm:text-xl font-heading font-bold uppercase text-[#0B2545] tracking-tight">
              From Amrut Group Foundations to Tier-1 Global Dealerships
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Operating across integrated group entities—<strong>AIMS Sales And Service Pvt. Ltd.</strong>, <strong>Amrut Quarry</strong>, <strong>AIMS Corporation</strong>, <strong>AIMS Aggregate</strong>, and <strong>AEON Infrasolutions LLP</strong>—the group acts as the direct, authorized channel partner for global market leaders: <strong>Komatsu India</strong>, <strong>Larsen &amp; Toubro (L&amp;T)</strong>, <strong>ExxonMobil Lubricants</strong>, <strong>Propel Industries</strong>, <strong>ASCENSO Tyres</strong>, and <strong>PROPEL EV</strong>.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Honored in Larsen &amp; Toubro’s national corporate publication <em className="font-serif">Ripples</em> (December 2021) for over three decades of business integrity, AIMS Group maintains state-of-the-art regional service depots across Ahmedabad, Surat, Rajkot, Gandhidham, Vadodara, and Mehsana.
            </p>

            {/* Quick Chronology Badges */}
            <div id="milestones" className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2 scroll-mt-28">
              <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0B2545] text-xs font-mono font-medium">
                1986: Inception Amrut Group
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0B2545] text-xs font-mono font-medium">
                2002: L&amp;T &amp; Komatsu Dealership
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0B2545] text-xs font-mono font-medium">
                2012: ExxonMobil Distributorship
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-100/70 text-amber-900 text-xs font-mono font-bold">
                2026: AEON Clean EV Haulage
              </span>
            </div>
          </div>
        </div>

        {/* Group Companies, Partners & Directors Directory */}
        <div id="group-directory" className="py-10 border-b border-slate-200/80 scroll-mt-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-amber-800 mb-1">
                <Users className="w-3.5 h-3.5 text-[#F1B030]" />
                <span>CORPORATE STRUCTURE &amp; LEADERSHIP DIRECTORY</span>
              </div>
              <h3 className="text-lg sm:text-xl font-heading font-bold uppercase text-[#0B2545] tracking-tight">
                Group Entities, Directors &amp; Partners
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500">
              5 Registered Group Entities • Direct Promoter Contact
            </span>
          </div>

          {/* Desktop & Tablet Table View */}
          <div className="hidden md:block overflow-x-auto rounded-md border border-slate-200 shadow-sm bg-white">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#0B2545] text-white font-mono uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4 font-bold w-12 text-center border-r border-white/10">No</th>
                  <th className="py-3 px-4 font-bold border-r border-white/10">Company Name</th>
                  <th className="py-3 px-4 font-bold border-r border-white/10">Partner / Director</th>
                  <th className="py-3 px-4 font-bold w-12 text-center border-r border-white/10">#</th>
                  <th className="py-3 px-4 font-bold border-r border-white/10">Name</th>
                  <th className="py-3 px-4 font-bold border-r border-white/10">Contact No</th>
                  <th className="py-3 px-4 font-bold">Mail ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {GROUP_GOVERNANCE_DIRECTORY.map((company) =>
                  company.members.map((member, idx) => (
                    <tr
                      key={`${company.no}-${member.sr}`}
                      className={`${
                        company.no % 2 === 0 ? 'bg-slate-50/50' : 'bg-white'
                      } hover:bg-amber-50/40 transition-colors`}
                    >
                      {idx === 0 && (
                        <>
                          <td
                            rowSpan={company.members.length}
                            className="py-3 px-4 text-center font-mono font-bold text-[#0B2545] align-top border-r border-slate-200 bg-slate-50/80"
                          >
                            {company.no}
                          </td>
                          <td
                            rowSpan={company.members.length}
                            className="py-3 px-4 font-heading font-bold text-[#0B2545] align-top border-r border-slate-200"
                          >
                            <div className="flex items-start gap-2">
                              <Building2 className="w-4 h-4 text-[#F1B030] shrink-0 mt-0.5" />
                              <span>{company.companyName}</span>
                            </div>
                          </td>
                          <td
                            rowSpan={company.members.length}
                            className="py-3 px-4 align-top border-r border-slate-200"
                          >
                            <span
                              className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                                company.designation === 'Director'
                                  ? 'bg-[#0B2545] text-[#F1B030]'
                                  : 'bg-amber-50 text-amber-900 border border-[#F1B030]/40'
                              }`}
                            >
                              {company.designation}
                            </span>
                          </td>
                        </>
                      )}
                      <td className="py-2.5 px-4 text-center font-mono text-slate-500 border-r border-slate-100">
                        {member.sr}
                      </td>
                      <td className="py-2.5 px-4 font-medium text-slate-800 border-r border-slate-100">
                        {member.name}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-slate-700 border-r border-slate-100 whitespace-nowrap">
                        <a
                          href={`tel:+91${member.contact}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#0B2545] hover:underline"
                        >
                          <Phone className="w-3 h-3 text-[#F1B030]" />
                          <span>{member.contact}</span>
                        </a>
                      </td>
                      <td className="py-2.5 px-4 font-mono text-slate-700">
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#0B2545] hover:underline break-all"
                        >
                          <Mail className="w-3 h-3 text-[#F1B030] shrink-0" />
                          <span>{member.email}</span>
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Directory Cards */}
          <div className="md:hidden space-y-4">
            {GROUP_GOVERNANCE_DIRECTORY.map((company) => (
              <div
                key={company.no}
                className="rounded-md border border-slate-200 bg-white overflow-hidden shadow-xs"
              >
                <div className="bg-[#0B2545] text-white px-4 py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-[#F1B030] text-[#0B2545] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {company.no}
                    </span>
                    <h4 className="font-heading font-bold text-sm uppercase truncate">
                      {company.companyName}
                    </h4>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[#F1B030] text-[10px] font-mono font-bold uppercase shrink-0">
                    {company.designation}
                  </span>
                </div>

                <div className="divide-y divide-slate-100">
                  {company.members.map((member) => (
                    <div key={member.sr} className="p-3.5 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 font-semibold text-[#0B2545]">
                        <span className="font-mono text-[11px] text-slate-400">0{member.sr}.</span>
                        <span>{member.name}</span>
                      </div>
                      <div className="flex flex-col gap-1 pl-6 font-mono text-[11px] text-slate-600">
                        <a
                          href={`tel:+91${member.contact}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#0B2545]"
                        >
                          <Phone className="w-3 h-3 text-[#F1B030] shrink-0" />
                          <span>{member.contact}</span>
                        </a>
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#0B2545] break-all"
                        >
                          <Mail className="w-3 h-3 text-[#F1B030] shrink-0" />
                          <span>{member.email}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Circular Key Metrics Row (Zero Square Boxes) */}
        <div className="pt-8 flex flex-wrap items-center justify-around gap-6 text-center">
          <div>
            <span className="text-2xl sm:text-3xl font-mono font-bold text-[#0B2545] block">38+</span>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">Years of Heritage</span>
          </div>
          <div className="hidden sm:block w-px h-8 bg-slate-200" />
          <div>
            <span className="text-2xl sm:text-3xl font-mono font-bold text-[#0B2545] block">450+</span>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">Active Machinery Fleets</span>
          </div>
          <div className="hidden sm:block w-px h-8 bg-slate-200" />
          <div>
            <span className="text-2xl sm:text-3xl font-mono font-bold text-[#0B2545] block">6</span>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">Regional Service Depots</span>
          </div>
          <div className="hidden sm:block w-px h-8 bg-slate-200" />
          <div>
            <span className="text-2xl sm:text-3xl font-mono font-bold text-[#0B2545] block">ISO 9001</span>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">Certified Workshops</span>
          </div>
        </div>

      </div>
    </section>
  );
}
