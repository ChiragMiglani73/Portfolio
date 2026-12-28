import { workData } from '@/assets/assets'
import { motion } from 'motion/react'

const Projects = () => (
  <motion.section
    id="work"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
    className="mx-auto max-w-[72rem] px-6 py-16 scroll-mt-20"
  >
    <h2 className="text-center text-5xl font-ovo mb-12">Projects</h2>
    <div className="grid gap-6 md:grid-cols-2">
      {workData.map(({ title, date, url, stack, description }) => (
        <article key={title} className="flex flex-col items-start gap-4 rounded-2xl border border-gray-400 p-6 lg:p-8">
          <p className="text-sm opacity-75">{date}</p>
          <h3 className="text-3xl font-ovo">{title}</h3>
          <p className="text-sm font-semibold">{stack}</p>
          <p className="leading-7 font-ovo">{description}</p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${title} live demo`}
            className="mt-auto rounded-full border px-5 py-2 transition-colors hover:bg-violet-800"
          >
            Live demo <span aria-hidden="true">↗</span>
          </a>
        </article>
      ))}
    </div>
  </motion.section>
)

export default Projects
