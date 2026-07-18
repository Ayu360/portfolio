import { profile } from '../data/resumeData'

export default function Footer() {
  return (
    <footer className="py-8 px-6 text-center text-muted text-sm border-t border-white/5">
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with React, Node.js & Tailwind CSS.
      </p>
    </footer>
  )
}
