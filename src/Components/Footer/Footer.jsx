import { MdOutlineEmail } from "react-icons/md";
import { FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";
import { profile } from "../../data/portfolio";

const strip = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const contacts = [
  { Icon: MdOutlineEmail, href: `mailto:${profile.email}`, label: profile.email },
  { Icon: FaLinkedin, href: profile.linkedin, label: strip(profile.linkedin) },
  { Icon: FaGithub, href: profile.github, label: strip(profile.github) },
  { Icon: FaGlobe, href: profile.website, label: strip(profile.website) },
];

const Footer = () => (
  <footer id="contact" className="bg-gradient-to-r from-gray-900 to-black">
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 md:flex-row md:justify-between">
      <div>
        <h2 className="text-3xl font-bold md:text-5xl">Contact</h2>
        <p className="mt-2 text-gray-300 md:text-xl">Feel free to reach out!</p>
      </div>

      <ul className="space-y-3 md:text-lg">
        {contacts.map(({ Icon, href, label }) => {
          const external = href.startsWith("http");
          return (
            <li key={href}>
              <a
                href={href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="flex items-center gap-3 break-all hover:text-green-400"
              >
                <Icon size={20} className="shrink-0" aria-hidden="true" />
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
    <p className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
      © {new Date().getFullYear()} {profile.name}. All rights reserved.
    </p>
  </footer>
);

export default Footer;
