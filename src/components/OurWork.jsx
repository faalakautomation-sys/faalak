import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCalendar, FiMessageCircle, FiPhoneCall } from "react-icons/fi";
import notificationWorkflow from "../assets/faalak-notification-workflow.svg";
import whatsappAutomationImage from "../assets/whatsapp-automatino.jpeg";
import { industriesMenu } from "../data/menuData";
import { industryPresets } from "../data/industryPresets";
import Title from "./Title";

const featuredCapabilities = [
  { icon: FiMessageCircle, label: "Instant answers to common questions" },
  { icon: FiCalendar, label: "Bookings and follow-ups automated" },
  { icon: FiPhoneCall, label: "Lead details shared with your team" },
];

const industryCards = industryPresets
  .map((preset) => {
    const industry = industriesMenu.find((item) => item.slug === preset.slug);
    if (!industry) return null;

    return {
      name: industry.name,
      emphasis: industry.tagline,
      description: preset.cardDescription,
      image: preset.cardImage,
      imageAlt: preset.cardImageAlt,
      href: `/industries/${industry.slug}`,
    };
  })
  .filter(Boolean);
const featuredIndustry = {
  name: "WhatsApp Automation",
  emphasis: "Turn customer questions into helpful replies, bookings and follow-ups.",
  description: "Automate common WhatsApp conversations, capture leads and send timely updates while keeping your team in control.",
  image: whatsappAutomationImage,
  imageAlt: "WhatsApp automation flow showing customer inquiries, AI responses, appointment booking and follow-up reminders",
  href: "/resources/blog",
};

export const WhoItsFor = () => (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      id="who-its-for"
      className="relative flex flex-col items-center gap-5 px-4 pt-14 text-gray-800 sm:px-12 sm:pt-16 lg:px-16"
    >
      <Title
        title="Built for busy GTA businesses"
        desc="From the first hello to the next booked appointment, Faalak helps Canadian teams stay responsive without adding more to their plate."
      />

      <div className="faalak-work-grid w-full max-w-[1340px]">
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="faalak-work-featured group relative isolate overflow-hidden rounded-2xl bg-[#14202b] text-white"
        >
          <div className="grid md:grid-cols-[1.2fr_1fr]">
            <div className="flex items-center justify-center bg-white p-3 sm:p-5 lg:p-7">
              <img
                src={featuredIndustry.image}
                alt={featuredIndustry.imageAlt}
                className="h-auto max-h-[34rem] w-full object-contain"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col justify-center p-5 pb-20 sm:p-7 sm:pb-20 lg:p-10 lg:pb-20">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold tracking-wide">{featuredIndustry.name}</p>
                <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                  Made for Canada
                </span>
              </div>
              <h3 className="mt-6 max-w-2xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                {featuredIndustry.emphasis}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-5 text-white/85 sm:text-base sm:leading-6">
                {featuredIndustry.description}
              </p>

              <ul className="mt-5 space-y-3 border-t border-white/35 pt-4">
                {featuredCapabilities.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-start gap-2.5 text-sm leading-5 text-white/90">
                    <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#9fc8ed]" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            to={featuredIndustry.href}
            className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            aria-label={`Explore Faalak for ${featuredIndustry.name.toLowerCase()}`}
          />
          <span className="pointer-events-none absolute bottom-7 right-7 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur-sm transition group-hover:bg-white group-hover:text-[#14202b] sm:bottom-9 sm:right-9">
            <FiArrowUpRight aria-hidden="true" className="h-5 w-5" />
          </span>
        </motion.article>

        <div className="faalak-work-sidecards">
          {industryCards.slice(1).map((card, index) => (
            <motion.article
              key={card.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              viewport={{ once: true }}
              className="faalak-work-card group relative isolate flex flex-col overflow-hidden rounded-2xl bg-[#14202b] p-5 text-white"
            >
              <img
                src={card.image}
                alt={card.imageAlt}
                className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/15 to-black/80" />

              <p className="text-sm font-semibold tracking-wide">{card.name}</p>
              <div className="mt-auto max-w-sm pt-12">
                <h3 className="text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
                  {card.emphasis}
                </h3>
                <p className="mt-2 text-sm leading-5 text-white/85">{card.description}</p>
              </div>
              <Link
                to={card.href}
                className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                aria-label={`Explore Faalak for ${card.name.toLowerCase()}`}
              />
              <span className="pointer-events-none absolute bottom-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur-sm transition group-hover:bg-white group-hover:text-[#14202b]">
                <FiArrowUpRight aria-hidden="true" className="h-5 w-5" />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
);

export const HowItWorks = () => (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="px-4 pb-16 pt-8 sm:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-5xl border border-[#ded8d0] bg-[#f8f7f4] p-4 sm:p-6">
        <div className="mb-4 flex flex-col gap-1 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0054a8]">
              How it works
            </p>
            <h2
              id="how-it-works-title"
              className="mt-1 text-xl font-semibold tracking-tight text-[#201e1c] sm:text-2xl"
            >
              From the call to a WhatsApp follow-up.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-5 text-[#68635d]">
            Calls, lead alerts, and appointment updates—connected in one simple workflow.
          </p>
        </div>
        <img
          src={notificationWorkflow}
          alt="Faalak workflow showing a customer call answered, a new lead sent to the business owner's WhatsApp, and an appointment confirmed"
          className="mx-auto block h-auto w-full rounded-xl border border-[#e2ddd6] bg-white"
          loading="lazy"
        />
      </div>
    </motion.section>
);

export default WhoItsFor;
