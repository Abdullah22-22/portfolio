import { Icons } from "@/assets/icons";

/** Shared by the sidebar and the icon rail so they never drift apart. */
const navLinks = [
  { to: "/", key: "nav.home", icon: Icons.home, end: true },
  { to: "/about", key: "nav.about", icon: Icons.about },
  { to: "/resume", key: "nav.resume", icon: Icons.resume },
  { to: "/portfolio", key: "nav.portfolio", icon: Icons.portfolio },
  { to: "/contact", key: "nav.contact", icon: Icons.contact },
];

export default navLinks;
