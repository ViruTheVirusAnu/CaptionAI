import { Code2 } from 'lucide-react'

const GITHUB_URL = 'https://github.com/ViruTheVirusAnu/CaptionAI'

export function Footer() {
  return (
    <footer id="github" className="border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <p className="font-bold text-[#111827]">
            CaptionAI
          </p>

          <p className="mt-1 text-sm text-[#6B7280]">
            Built for AI Hackathon
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#6B7280]">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-[#111827]"
          >
            <Code2 size={16} />
            GitHub
          </a>

          <a
            href="#"
            className="transition hover:text-[#111827]"
          >
            Privacy
          </a>
        </div>
      </div>
    </footer>
  )
}