import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import Logo from "./Logo";
import Link from "next/link";

interface Footer7Props {
  
  sections?: Array<{
    title: string;
    links: Array<{ name: string; href: string }>;
  }>;
  description?: string;
  socialLinks?: Array<{
    icon: React.ReactElement;
    href: string;
    label: string;
  }>;
  copyright?: string;
  legalLinks?: Array<{
    name: string;
    href: string;
  }>;
}

const defaultSections = [
  {
    title: "Quick Links",
    links: [
      { name: "Home", href: "/" },
      { name: "Foods", href: "/foods" },
      { name: "Rides", href: "/rides" },
      { name: "About", href: "/about" },
    ],
  },
  {
    title: "Get Started",
    links: [
      { name: "Register", href: "/signup" },
      { name: "Signin", href: "/signin" },
    ],
  },
];

const defaultSocialLinks = [
  { icon: <FaInstagram className="size-5" />, href: "/", label: "Instagram" },
  { icon: <FaFacebook className="size-5" />, href: "/", label: "Facebook" },
  { icon: <FaTwitter className="size-5" />, href: "/", label: "Twitter" },
  { icon: <FaLinkedin className="size-5" />, href: "/", label: "LinkedIn" },
];



const Footer7 = ({

  sections = defaultSections,
  description = "A food & ride-sharing platform. Explore nearby restaurants and order food . Book a ride from one location to another",
  socialLinks = defaultSocialLinks,
  copyright = "© 2025 Deligo Lite All rights reserved.",

}: Footer7Props) => {
  return (
    <section className="py-32 px-5">
      <div >
        <div className="flex w-full  justify-between gap-10 lg:flex-row lg:items-start lg:text-left">
          <div className="flex w-full flex-col justify-between gap-6 lg:items-start">
            {/* Logo */}
            <div className="flex items-center gap-2 lg:justify-start">
              <Link href={"/"}>
               <Logo></Logo>
              </Link>
              <h2 className="text-xl font-semibold">Deligo Lite</h2>
            </div>
            <p className="text-muted-foreground max-w-[70%] text-sm">
              {description}
            </p>
            <ul className="text-muted-foreground flex items-center space-x-6">
              {socialLinks.map((social, idx) => (
                <li key={idx} className="hover:text-primary font-medium">
                  <a href={social.href} aria-label={social.label}>
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid w-full gap-6 md:grid-cols-3 lg:gap-20">
            {sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="text-muted-foreground space-y-3 text-sm">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="hover:text-primary font-medium"
                    >
                      <Link href={link.href}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="text-muted-foreground mt-8 text-center">
          <p className="order-2 lg:order-1">{copyright}</p>
         
        </div>
      </div>
    </section>
  );
};

export { Footer7 };
