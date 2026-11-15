'use client';
import { Briefcase, MapPin } from 'lucide-react';

const jobs = [
  {
    role: 'Full Stack Developer',
    company: 'Electronic Shell Co., Ltd.',
    period: 'Jan 2026 – Present',
    current: true,
    type: 'Full-time',
    location: 'Khon Kaen · On-site',
    description: '',
    tech: ['Vue.js', 'React', 'NestJS', 'PostgreSQL', 'Proxmox', 'Bitbucket'],
  },
  {
    role: 'Full Stack Developer',
    company: 'CJK Chairak Co., Ltd.',
    period: 'Mar 2025 – Sep 2025',
    type: 'Full-time',
    location: 'Roi Et · On-site',
    description: 'Built the company ERP system end to end, from REST APIs and database design to the web front end.',
    tech: ['NestJS', 'PostgreSQL', 'Angular', 'TypeScript', 'Bootstrap 5'],
  },
  {
    role: 'Full Stack Developer',
    company: 'The Parich',
    period: 'Oct 2024 – Dec 2024',
    type: 'Full-time',
    location: 'Remote',
    description: 'Built a back-office system for employee time tracking and payroll calculation, with Excel export.',
    tech: ['PHP', 'MySQL', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
  },
  {
    role: 'Programmer',
    company: 'PlaySmart IoT & Systems Co., Ltd.',
    period: 'Apr 2023 – Jun 2023',
    type: 'Internship',
    location: 'Remote',
    description:
      'Designed and installed IoT systems with real-time dashboards. Teaching assistant for the "IoT System Design and Installation" course by the Institute for Skill Development.',
    tech: ['ESP32', 'MQTT', 'LoRa', 'WebSocket', 'Flask', 'MongoDB', 'MySQL', 'Grafana', 'InfluxDB'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen py-24 px-6" style={{ background: 'var(--bg-alt)' }}>
      <div className="max-w-4xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="font-mono text-red-500 text-xs tracking-[0.3em] uppercase mb-3">
            Where I&apos;ve worked
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'Archivo Black, sans-serif', color: 'var(--text-1)' }}
          >
            Experience
          </h2>
          <div className="mt-4 mx-auto h-px w-12 bg-red-600" />
        </div>

        {/* Timeline */}
        <div className="relative pl-8 md:pl-10">
          <div
            className="absolute left-[5px] top-3 bottom-3 w-px"
            style={{
              background: 'linear-gradient(to bottom, #dc2626, rgba(220,38,38,0.2), transparent)',
            }}
          />

          <ol className="space-y-6">
            {jobs.map((job) => (
              <li key={`${job.company}-${job.period}`} className="relative">
                {/* Dot */}
                <div
                  className="absolute -left-8 md:-left-10 top-7 w-3 h-3 rounded-full border-2"
                  style={
                    job.current
                      ? {
                          background: '#dc2626',
                          borderColor: 'var(--bg-alt)',
                          boxShadow: '0 0 8px rgba(220,38,38,0.6)',
                        }
                      : { background: 'var(--text-4)', borderColor: 'var(--bg-alt)' }
                  }
                />

                <article
                  className="rounded-2xl p-6 transition-colors duration-300"
                  style={{
                    border: job.current ? '1px solid rgba(220,38,38,0.25)' : '1px solid var(--border)',
                    background: 'var(--bg-card)',
                  }}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-xs text-red-500">{job.period}</span>
                    {job.current && (
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-600 text-white">
                        Present
                      </span>
                    )}
                  </div>

                  <h3 className="font-mono font-semibold text-base" style={{ color: 'var(--text-1)' }}>
                    {job.role}
                  </h3>
                  <p className="font-mono text-sm mb-3" style={{ color: 'var(--text-2)' }}>
                    {job.company}
                  </p>

                  <div
                    className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs mb-4"
                    style={{ color: 'var(--text-3)' }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      {job.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                  </div>

                  {job.description && (
                    <p className="font-mono text-xs leading-relaxed mb-4" style={{ color: 'var(--text-2)' }}>
                      {job.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md font-mono text-xs"
                        style={{ background: 'rgba(220,38,38,0.08)', color: 'var(--text-2)' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
