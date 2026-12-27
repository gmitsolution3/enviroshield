"use client";

import SocialIcon from "@/components/icon/SocialIcons";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { fadeUp, viewportOnce } from "./animations/variants";
import { CookiePreferencesButton } from "./consent/CookiePreferencesButton";
import Container from "./Container";
import Logo from "./Logo";

const socials = [
  {
    name: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/enviroshieldbd",
  },
  {
    name: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/enviroshield.bd",
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/enviroshieldbd/",
  },
];

const PHONE_NUMBERS = [
  "+880 1613-220101",
  "+880 1613-220101",
];

const EMAIL_ADDRESSES = [
  "enviroshield.bd@gmail.com",
  "enviroshield.bd@gmail.com",
];

const cols = [
  {
    title: "Explore",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our services", href: "/services" },
      { label: "Projects", href: "/projects" },
      { label: "Products", href: "/products" },
      { label: "News", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  const reduce = useReducedMotion();

  return (
    <footer className="bg-[#00283d] pt-[55px] text-[#a9c1ce] min-[601px]:pt-[75px]">
      <Container className="grid grid-cols-2 gap-x-5 gap-y-9 pb-[64px] min-[901px]:grid-cols-[1.45fr_1fr_1fr_1.2fr] min-[901px]:gap-[50px]">
        {/* Brand */}
        <motion.div
          className="col-span-2 min-[901px]:col-span-1"
          variants={reduce ? undefined : fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={viewportOnce}
        >
          <Logo light />

          <p className="mb-[22px] mt-[22px] max-w-[280px] text-[13px] leading-[1.7] text-[#91afbd]">
            Founded in Australia in 2009 and operating in Bangladesh since 2017, Enviro Shield delivers advanced waterproofing, epoxy/PU flooring, in-house chemical manufacturing, and protective coating solutions.
          </p>

          <div className="flex gap-2">
            {socials.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid size-[34px] place-items-center rounded-[11px] border border-[#547482] text-[#d8e7ee] transition-colors duration-200 hover:border-white hover:bg-white/10 hover:text-white"
                whileHover={
                  reduce ? undefined : { scale: 1.08, y: -2 }
                }
                transition={{ duration: 0.2 }}
              >
                <SocialIcon name={social.name} size={16} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Explore */}
        {cols.map((col, index) => (
          <motion.div
            key={col.title}
            variants={reduce ? undefined : fadeUp}
            initial={reduce ? false : "hidden"}
            whileInView="visible"
            viewport={viewportOnce}
            transition={{
              delay: reduce ? 0 : 0.1 * (index + 1),
            }}
          >
            <h4 className="mb-5 mt-1 text-[12px] font-normal uppercase tracking-[0.12em] text-white">
              {col.title}
            </h4>

            {col.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="mb-[10px] block text-[13px] leading-[1.7] transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        ))}

        {/* Opening Hours */}
        <motion.div
          variants={reduce ? undefined : fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={viewportOnce}
          transition={{
            delay: reduce ? 0 : 0.2,
          }}
        >
          <h4 className="mb-5 mt-1 text-[12px] font-normal uppercase tracking-[0.12em] text-white">
            Opening hours
          </h4>

          <p className="mb-[10px] text-[13px] leading-[1.7]">
            Saturday – Thursday
            <br />
            <strong className="font-bold text-white">
              9:00 AM – 6:00 PM
            </strong>
          </p>

          <p className="mb-[10px] text-[13px] leading-[1.7]">
            Friday
            <br />
            <strong className="font-bold text-white">Closed</strong>
          </p>
        </motion.div>

        {/* Contact */}
        <motion.div
          className="col-span-2 min-[901px]:col-span-1"
          variants={reduce ? undefined : fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={viewportOnce}
          transition={{
            delay: reduce ? 0 : 0.3,
          }}
        >
          <h4 className="mb-5 mt-1 text-[12px] font-normal uppercase tracking-[0.12em] text-white">
            Get in touch
          </h4>

          <div className="space-y-4">
            <div className="flex items-start gap-3 text-[13px] leading-[1.7]">
              <Phone
                size={16}
                className="mt-1 shrink-0 text-[#91afbd]"
                aria-hidden="true"
              />
              <div className="flex flex-col space-y-1">
                {PHONE_NUMBERS.map((phone, i) => (
                  <a
                    key={`phone-${i}`}
                    href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-3 text-[13px] leading-[1.7]">
              <Mail
                size={16}
                className="mt-1 shrink-0 text-[#91afbd]"
                aria-hidden="true"
              />
              <div className="flex min-w-0 flex-col space-y-1">
                {EMAIL_ADDRESSES.map((email, i) => (
                  <a
                    key={`email-${i}`}
                    href={`mailto:${email}`}
                    className="break-all transition-colors duration-200 hover:text-white"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-3 text-[13px] leading-[1.7]">
              <MapPin
                size={16}
                className="mt-0.5 shrink-0 text-[#91afbd]"
                aria-hidden="true"
              />
              <span>
                House #13~15, Road # 22, Block # B,
                <br /> Bauniabad R/A, Mirpur-11, Dhaka-1216
              </span>
            </div>
          </div>
        </motion.div>
      </Container>

      {/* Bottom */}
      <Container className="flex flex-col justify-between gap-3 border-t border-[#214a5d] py-5 text-[11px] text-[#7797a5] min-[601px]:flex-row min-[601px]:items-center">
        <span>© 2026 Enviro Shield. All rights reserved.</span>

        <span className="flex flex-wrap items-center gap-2">
          <Link
            href="/privacy"
            className="transition-colors duration-200 hover:text-white"
          >
            Privacy Policy
          </Link>
          <span>•</span>
          <Link
            href="/terms"
            className="transition-colors duration-200 hover:text-white"
          >
            Terms & Conditions
          </Link>
          <span>•</span>
          <CookiePreferencesButton />
        </span>

        <span>
          Developed by{" "}
          <a
            href="https://www.gmitsolution.net"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#a9c1ce] transition-colors duration-200 hover:text-white"
          >
            GM IT Solution
          </a>
        </span>
      </Container>
    </footer>
  );
}