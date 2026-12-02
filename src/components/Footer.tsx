import { LINKS } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container-page flex flex-col gap-3 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Arunendra Tripathi</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><a href="#experience" className="hover:text-fg">Experience</a></li>
            <li><a href="#projects" className="hover:text-fg">Projects</a></li>
            <li><a href="#achievements" className="hover:text-fg">Achievements</a></li>
            <li><a href="#faq" className="hover:text-fg">FAQ</a></li>
            <li><a href={LINKS.resume} className="hover:text-fg">Résumé (PDF)</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
