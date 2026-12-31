import officialLogo from "../assets/logo/vimaan-suan-foundation.png";

export const site = {
  name: "Vimaan Suan Foundation",
  demo: true,
  logoSrc: officialLogo,
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Adopt", href: "/adopt" },
    { label: "Cats", href: "/cats" },
    { label: "Contact", href: "/contact" },
    { label: "Donate", href: "/donate" },
  ],
} as const;
