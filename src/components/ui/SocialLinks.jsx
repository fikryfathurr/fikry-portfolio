import { githubProfileUrl } from "../../data/projects.js";

const links = [
  {
    key: "github",
    href: githubProfileUrl,
    external: true,
    path: "M12 .297a12 12 0 0 0-3.793 23.385c.6.112.82-.258.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.084 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.42-1.305.763-1.605-2.665-.304-5.467-1.334-5.467-5.931 0-1.31.468-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6.006 0c2.292-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.233 1.911 1.233 3.221 0 4.609-2.807 5.624-5.48 5.921.431.372.816 1.102.816 2.222v3.293c0 .322.216.694.825.576A12.002 12.002 0 0 0 12 .297",
  },
  {
    key: "email",
    href: "mailto:fikryfathurr203@gmail.com",
    path: "M2.25 4.5A2.25 2.25 0 0 0 0 6.75v10.5A2.25 2.25 0 0 0 2.25 19.5h19.5A2.25 2.25 0 0 0 24 17.25V6.75a2.25 2.25 0 0 0-2.25-2.25H2.25Zm.42 1.5h18.66L12 12.87 2.67 6Zm-.92 1.15 7.64 5.15-7.64 5.15v-10.3Zm20.5 0v10.3l-7.64-5.15 7.64-5.15ZM10.75 13.2l.83.56a.75.75 0 0 0 .84 0l.83-.56 7.65 5.15H3.1l7.65-5.15Z",
  },
  {
    key: "instagram",
    href: "https://www.instagram.com/f.ily__/",
    external: true,
    path: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm4.5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
  },
];

export default function SocialLinks({ className, labels = {} }) {
  return (
    <div className={className} role="group" aria-label={labels.group || "Contact links"}>
      {links.map(({ key, href, external, path }) => {
        const label = labels[key] || key;
        return (
          <a
            className="social-icon-link"
            href={href}
            key={key}
            aria-label={label}
            title={label}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d={path} />
            </svg>
          </a>
        );
      })}
    </div>
  );
}
