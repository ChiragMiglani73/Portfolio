const roles = [
  {
    organization: 'Team Kalpana',
    title: 'Graphic Design Head',
    dates: 'Nov 2025 – Jul 2026',
    description: 'I led and mentored the aerospace society’s design team and created more than 10 graphics.',
  },
  {
    organization: 'DevComm',
    title: 'Executive Committee Member',
    dates: 'Jun 2024 – Jun 2025',
    description: 'I developed frontend features for AVINYA, NSUT’s tech fest website, and coordinated logistics and promotion for four or more technical events.',
  },
]

const achievements = [
  { result: '1650+', event: 'LeetCode', detail: 'Contest rating' },
  { result: 'Top 700', event: 'Ericsson Edge Academia', detail: 'Selected worldwide for the 2025–26 program' },
  { result: 'Top 50', event: 'Smart India Hackathon 2025', detail: 'Teams in NSUT’s internal screening' },
  { result: 'Finalist', event: 'FinTech Hackathon', detail: 'IIIT Delhi' },
  { result: 'Gold', event: 'College Winter Sports Tournament', detail: 'Football · February 2024' },
]

const Highlights = () => (
  <section className="mx-auto grid max-w-[72rem] gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-14">
    <div className="lg:py-8">
      <h2 className="mb-9 font-ovo text-4xl">Leadership</h2>
      <ol className="ml-2 border-l border-violet-700">
        {roles.map(({ organization, title, dates, description }) => (
          <li key={organization} className="relative pl-7 pb-10 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-1.5 top-1 size-3 rounded-full bg-violet-300 ring-4 ring-violet-900"
            />
            <p className="text-sm font-medium tracking-wide text-violet-300">{dates}</p>
            <h3 className="mt-2 font-ovo text-3xl">{organization}</h3>
            <p className="mt-1 font-medium leading-6">{title}</p>
            <p className="mt-3 font-ovo leading-7 text-slate-300">{description}</p>
          </li>
        ))}
      </ol>
    </div>

    <div className="rounded-3xl border border-violet-800 bg-linear-to-br from-violet-950 to-[#180525] p-5 sm:p-8">
      <h2 className="mb-4 font-ovo text-4xl">Achievements</h2>
      <ul className="divide-y divide-violet-700/60">
        {achievements.map(({ result, event, detail }) => (
          <li key={event} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 py-4 sm:grid-cols-[7rem_1fr] sm:gap-5">
            <span className="font-ovo text-xl sm:text-2xl text-violet-300">{result}</span>
            <div>
              <h3 className="font-medium leading-6">{event}</h3>
              <p className="mt-1 text-sm leading-5 text-slate-300">{detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Highlights
