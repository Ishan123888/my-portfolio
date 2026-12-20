import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./Icons";
import { profile } from "../data/portfolio";

const btn = "grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-signal hover:text-signal";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p>Code · Automate · Innovate</p>
        <div className="flex gap-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={btn}>
            <GithubIcon size={17} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={btn}>
            <LinkedinIcon size={17} />
          </a>
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={btn}>
            <WhatsappIcon size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className={btn}>
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
