const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1EuRieYZN3/",
    icon: "M14 8h2.5V4.5H14c-2.5 0-4 1.6-4 4V11H7.5v3.5H10V21h3.5v-6.5h2.7l.5-3.5h-3.2V9c0-.6.3-1 .5-1z",
  },
  {
    name: "X",
    href: "https://x.com",
    icon: "M17.2 3.5h2.9l-6.3 7.2 7.4 9.8h-5.8l-4.5-5.9-5.2 5.9H2.8l6.7-7.7-7.1-9.3h5.9l4.1 5.4zm-1 15.3h1.6L7.5 5.1H5.8z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sadekulislamdev",
    icon: "M5.5 9h3.3v11H5.5zM7.1 3.8a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zM11 9h3.1v1.5c.5-.9 1.6-1.8 3.2-1.8 3.4 0 4 2.2 4 5.1V20H18v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H11z",
  },
];

export default function SocialLinks() {
  return (
    <div className="flex gap-2">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          className="flex size-11 items-center justify-center rounded-xl bg-pine text-soft transition-colors hover:bg-lime hover:text-forest"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d={social.icon} />
          </svg>
        </a>
      ))}
    </div>
  );
}
