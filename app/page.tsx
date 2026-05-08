"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Sparkles, Menu } from "lucide-react";
import {
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from "react-icons/fa";

import { HiArrowUpRight } from "react-icons/hi2";

const places = [
  {
    name: "Golden Temple",
    tag: "Sacred Experience",
    img: "/golden-temple.jpg",
  },
  {
    name: "Wagah Border",
    tag: "Patriotic Ceremony",
    img: "/wagah-border.jpg",
  },
  {
    name: "Jallianwala Bagh",
    tag: "History Walk",
    img: "/jallianwala-bagh.jpg",
  },
  {
    name: "Gobindgarh Fort",
    tag: "Culture & Shows",
    img: "/gobindgarh-fort.jpg",
  },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [showProblemCards, setShowProblemCards] = useState(false);
  const [planner, setPlanner] = useState({
  Budget: "₹999",
  Vibe: "Spiritual",
  Duration: "1 Day",
  Food: "Punjabi Food",
  Style: "Couple",
});
const [activeSet, setActiveSet] = useState(0);
const experienceSets = [
  [
    {
      name: "Ananya & Rohan",
      place: "Golden Temple Sunrise",
      img: "/traveler-1.jpg",
      text: "Hidden cafés and local food trails made the journey unforgettable.",
    },
    {
      name: "Kabir",
      place: "Old City Walk",
      img: "/traveler-2.jpg",
      text: "It felt like discovering the real soul of Amritsar.",
    },
    {
      name: "Meera",
      place: "Punjabi Food Trail",
      img: "/traveler-3.jpg",
      text: "Not rushed. Not touristy. Deeply personal.",
    },
  ],

  [
    {
      name: "Arjun’s Family",
      place: "Stress-Free Journey",
      img: "/traveler-4.jpg",
      text: "Smart planning saved us hours every single day.",
    },
    {
      name: "Simran",
      place: "Spiritual Experience",
      img: "/traveler-5.jpg",
      text: "The sunrise at Golden Temple felt magical.",
    },
    {
      name: "Neha",
      place: "Hidden Local Moments",
      img: "/traveler-6.jpg",
      text: "We explored places never shown in normal blogs.",
    },
  ],
];

const [activePlan, setActivePlan] = useState(1);

const plans = [
  {
    title: "Basic Plan",
    price: "₹999",
    label: "Quick & Structured",
    bestFor: "Solo travelers, short trips, first-time visitors",
    vibe: "Simple, clear and easy",
    description:
      "A clean Amritsar plan for travelers who want structure without confusion.",
    highlights: [
      "Basic itinerary flow",
      "Important places covered",
      "Time-saving route suggestions",
      "Simple travel guidance",
    ],
  },
  {
    title: "Curated Plan",
    price: "₹1,999",
    label: "Recommended",
    bestFor: "Couples, friends, experience-focused travelers",
    vibe: "Personal, local and smoother",
    description:
      "The ideal balance of AI personalization, local intelligence and better travel flow.",
    highlights: [
      "Personalized itinerary",
      "Hidden local recommendations",
      "Food & café suggestions",
      "Crowd-smart planning",
      "WhatsApp assistance",
    ],
  },
  {
    title: "VIP Plan",
    price: "₹2,999",
    label: "Premium Assistance",
    bestFor: "Families, premium travelers, occasion-based trips",
    vibe: "Deeply personalized and stress-free",
    description:
      "Premium planning support with deeper personalization and smoother assistance.",
    highlights: [
      "Premium itinerary curation",
      "Deeper local personalization",
      "Family-friendly planning",
      "Priority WhatsApp support",
      "Occasion-based suggestions",
    ],
  },
];

useEffect(() => {
  const interval = setInterval(() => {
    setActiveSet((prev) => (prev + 1) % 2);
  }, 2000);

  return () => clearInterval(interval);
}, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % places.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
  const section = document.getElementById("problem-section");

  if (!section) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setShowProblemCards(true);
      }
    },
    { threshold: 0.25 }
  );

  observer.observe(section);

  return () => observer.disconnect();
}, []);
  

  return (
    <main className="min-h-screen overflow-hidden bg-[#f9f4ff] text-[#20132d]">
      {/* NAVBAR */}
      <nav className="fixed left-0 top-0 z-50 w-full px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between rounded-[32px] border border-white/70 bg-white/85 px-8 py-3 shadow-[0_18px_60px_rgba(139,92,246,0.18)] backdrop-blur-2xl">
          <img
            src="/movodream.png"
            alt="Movodream"
            className="h-13 w-auto object-contain scale-[2]"
          />

          <a
            href="#journey-plan"
            className="ml-auto hidden rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(217,70,239,0.35)] md:block"
          >
            Our plans
          </a>

          <a
            href="#journey-plan"
            className="hidden rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(217,70,239,0.35)] md:block"
          >
            Personalize Your Trip
          </a>

          <Menu className="md:hidden" />
        </div>
      </nav>

      {/* HERO */}
<section className="relative min-h-[72vh] px-6 pt-32 pb-32 md:px-12">
          {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/golden-temple.jpg"
            alt="Amritsar background"
            className="hero-bg h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f9f4ff]/95 via-[#f9f4ff]/75 to-[#f9f4ff]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f9f4ff] via-transparent to-white/30" />
        </div>

        {/* Movodream gradient glows */}
        <div className="absolute left-[-100px] top-[240px] h-[430px] w-[430px] rounded-full bg-[#d946ef]/25 blur-[130px]" />
        <div className="absolute right-[80px] top-[160px] h-[420px] w-[420px] rounded-full bg-[#8b5cf6]/25 blur-[140px]" />
        <div className="absolute right-[25%] bottom-[80px] h-[300px] w-[300px] rounded-full bg-[#38bdf8]/20 blur-[120px]" />

        <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
          {/* LEFT CONTENT */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d946ef]/20 bg-white/70 px-4 py-2 text-sm font-medium text-[#5d4a73] shadow-[0_12px_40px_rgba(139,92,246,0.12)] backdrop-blur-xl">
              <Sparkles size={16} className="text-[#d946ef]" />
              AI-powered Amritsar travel experience
            </div>

            <h2 className="max-w-[720px] text-[46px] font-semibold leading-[0.95] tracking-[-0.06em] text-[#20132d] md:text-[66px] xl:text-[82px]">
              Plan Amritsar Like a Local, Not a Tourist
            </h2>

            <p className="mt-7 max-w-[560px] text-lg leading-8 text-[#5d4a73]">
              Discover Golden Temple, Wagah Border, heritage walks, food streets
              and hidden local gems through a personalized AI-generated journey.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] px-7 py-3 text-sm font-semibold text-white shadow-[0_16px_45px_rgba(217,70,239,0.35)] transition hover:scale-[1.03]">
                Start Your Journey
                <ArrowUpRight
                  size={18}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <button className="rounded-full border border-[#b878ff]/25 bg-white/70 px-7 py-3 text-sm font-semibold text-[#20132d] shadow-[0_12px_35px_rgba(139,92,246,0.12)] backdrop-blur-xl transition hover:bg-white">
                Explore Amritsar
              </button>
            </div>

<div className="mt-8 grid max-w-[520px] grid-cols-3 gap-4 pb-2">
                <div>
                <h3 className="text-2xl font-semibold text-[#20132d]">3 Days</h3>
                <p className="text-sm text-[#6b5a7d]">Smart itinerary</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-[#20132d]">12+</h3>
                <p className="text-sm text-[#6b5a7d]">Places covered</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-[#20132d]">AI</h3>
                <p className="text-sm text-[#6b5a7d]">Local planning</p>
              </div>
            </div>
          </div>

          {/* RIGHT PLACE CARDS */}
          <div className="relative hidden h-[620px] translate-x-10 -top-65 lg:block">
            {places.map((place, index) => {
              const offset = (index - active + places.length) % places.length;

              return (
                <div
                  key={place.name}
                  className="absolute left-1/2 top-1/2 h-[560px] w-[420px] overflow-hidden rounded-[42px] border border-white/60 bg-white/30 shadow-[0_40px_120px_rgba(139,92,246,0.35)] backdrop-blur-xl transition-all duration-700"
                  style={{
                    transform:
                      offset === 0
                        ? "translate(-50%, -10%) scale(1)"
                        : offset === 1
                        ? "translate(5%, -6%) scale(.72)"
                        : offset === 2
                        ? "translate(-50%, -2%) scale(.55)"
                        : "translate(-105%, -6%) scale(.72)",
                    opacity: offset === 2 ? 0.35 : 1,
                    zIndex: offset === 0 ? 30 : offset === 1 || offset === 3 ? 20 : 10,
                    filter:
                      offset === 0
                        ? "blur(0px)"
                        : offset === 1 || offset === 3
                        ? "blur(1px)"
                        : "blur(3px)",
                  }}
                >
                  <img
                    src={place.img}
                    alt={place.name}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#14051f]/90 via-[#14051f]/25 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="mb-4 inline-flex rounded-full bg-white/25 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl">
                      {place.tag}
                    </div>

                    <h3 className="text-4xl font-semibold text-white">
                      {place.name}
                    </h3>

                    <p className="mt-3 flex items-center gap-2 text-sm text-white/75">
                      <MapPin size={15} />
                      Amritsar, Punjab
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOCAL EXPERIENCE SECTION */}
<section className="relative overflow-hidden bg-[#fbf7ff] px-6 pt-4 pb-4 md:px-12">

  {/* GLOW */}
  <div className="absolute left-[-120px] top-10 h-[420px] w-[420px] rounded-full bg-[#d946ef]/15 blur-[120px]" />
  <div className="absolute right-[-120px] bottom-0 h-[420px] w-[420px] rounded-full bg-[#8b5cf6]/15 blur-[120px]" />

  <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-20 lg:grid-cols-2">
    
    {/* LEFT CONTENT */}
    <div>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#d946ef]">
        The Movodream Experience
      </p>

      <h2 className="max-w-[650px] text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#20132d] md:text-7xl">
        Not another tourist itinerary.
        <span className="bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
          {" "}A deeply local Amritsar experience.
        </span>
      </h2>

      <p className="mt-8 max-w-[560px] text-lg leading-9 text-[#6b5a7d]">
        Movodream helps travelers discover the emotional side of Amritsar —
        hidden cafés, warm local interactions, cultural streets, spiritual
        moments and immersive experiences beyond crowded tourist routes.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        {[
          "Hidden streets",
          "Local cafés",
          "Cultural visuals",
          "Human moments",
          "Immersive storytelling",
        ].map((item, index) => (
          <div
            key={index}
            className="rounded-full border border-[#e9d7ff] bg-white/70 px-5 py-3 text-sm font-semibold text-[#4b355f] shadow-[0_10px_30px_rgba(139,92,246,0.08)] backdrop-blur-xl"
          >
            {item}
          </div>
        ))}
      </div>
    </div>

    {/* RIGHT COLLAGE - WITHLOCALS STYLE */}
<div className="relative h-[680px] w-full">
  {/* LEFT TALL IMAGE */}
  <div className="absolute left-[40px] top-[150px] overflow-hidden rounded-[30px] shadow-[0_30px_80px_rgba(139,92,246,0.18)]">
    <img
      src="/culture.jpg"
      alt=""
      className="h-[360px] w-[230px] object-cover"
    />
  </div>

  {/* CENTER TOP IMAGE */}
  <div className="absolute left-[240px] top-[60px] overflow-hidden rounded-[30px] shadow-[0_30px_80px_rgba(139,92,246,0.18)]">
    <img
      src="/local-experience.jpg"
      alt=""
      className="h-[250px] w-[240px] object-cover"
    />
  </div>

  {/* CENTER BOTTOM IMAGE */}
  <div className="absolute left-[240px] top-[340px] overflow-hidden rounded-[30px] shadow-[0_30px_80px_rgba(139,92,246,0.18)]">
    <img
      src="/street.jpg"
      alt=""
      className="h-[230px] w-[240px] object-cover"
    />
  </div>

  {/* RIGHT TOP IMAGE */}
  <div className="absolute right-[20px] top-0 overflow-hidden rounded-[30px] shadow-[0_30px_80px_rgba(139,92,246,0.18)]">
    <img
      src="/golden-night.jpg"
      alt=""
      className="h-[260px] w-[230px] object-cover"
    />
  </div>

  {/* RIGHT BOTTOM IMAGE */}
  <div className="absolute right-[20px] top-[300px] overflow-hidden rounded-[30px] shadow-[0_30px_80px_rgba(139,92,246,0.18)]">
    <img
      src="/food.jpg"
      alt=""
      className="h-[330px] w-[230px] object-cover"
    />
  </div>

  {/* LOCATION LABEL */}
  <div className="absolute bottom-[28px] left-[360px] flex items-center gap-4 text-[#6b5a7d]">
    <span className="text-2xl">‹</span>
    <span className="text-lg font-semibold">📍 Amritsar</span>
    <span className="text-2xl">›</span>
  </div>
</div>
  </div>
</section>

{/* PROBLEM SECTION */}
<section id="problem-section" className="relative overflow-hidden bg-[#fbf7ff] px-6 pt-3 pb-20 md:px-12">
    <div className="absolute left-[-140px] top-20 h-[420px] w-[420px] rounded-full animate-pulse bg-[#d946ef]/20 blur-[130px]" />
  <div className="absolute right-[-120px] bottom-20 h-[420px] w-[420px] rounded-full animate-pulse bg-[#8b5cf6]/20 blur-[130px]" />

  <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
    {/* LEFT CONTENT */}
    <div>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#d946ef]">
        The Problem
      </p>

      <h2 className="max-w-[760px] text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#20132d] md:text-6xl">
        Most Travelers Experience Only a Fraction of Amritsar.
      </h2>

      <p className="mt-6 max-w-[560px] text-lg leading-8 text-[#6b5a7d]">
        Normal travel planning is broken. Random blogs, tourist traps and
        generic itineraries make travelers miss the real local side of Amritsar.
      </p>

      <div className="mt-10 grid gap-4">
        {[
          "Random blogs create confusion",
          "Tourist traps waste time",
          "Poor planning ruins travel flow",
          "Generic itineraries ignore personal preferences",
          "Most travelers miss authentic local experiences",
        ].map((point, index) => (
          <div
            key={index}
            className={`flex items-start gap-4 rounded-2xl border border-[#eadcff] bg-white/70 p-5 shadow-[0_15px_45px_rgba(139,92,246,0.08)] backdrop-blur-xl transition-all duration-700 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(217,70,239,0.18)] ${
  showProblemCards
    ? "translate-y-0 opacity-100"
    : "translate-y-10 opacity-0"
}`}
style={{
  transitionDelay: `${index * 140}ms`,
}}          >
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-xs font-bold text-white">
              {index + 1}
            </span>
            <p className="text-base font-medium text-[#352145]">{point}</p>
          </div>
        ))}
      </div>

      
    </div>

    {/* RIGHT VISUAL */}
    <div className="relative">
      <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-[#d946ef]/25 blur-[70px]" />
      <div className="absolute -right-8 bottom-8 h-52 w-52 rounded-full bg-[#8b5cf6]/25 blur-[80px]" />

      <div className="problem-card relative overflow-hidden rounded-[42px]">
        <img
          src="/amritsar-experience.webp"
          alt="Amritsar experience"
          className="h-[560px] w-full rounded-[32px] object-cover transition duration-700 hover:scale-105"
        />

        <div className="absolute inset-3 rounded-[32px] bg-gradient-to-t from-[#120818]/75 via-[#120818]/20 to-transparent" />

        <div className="absolute bottom-10 left-10 right-10">
          <p className="mb-3 inline-flex rounded-full bg-white/25 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl">
            Not just places. Real experiences.
          </p>

          <h3 className="max-w-[560px] text-4xl font-semibold tracking-[-0.04em] text-white">
            Go beyond checklist travel.
          </h3>
        </div>
      </div>
      <div className="mt-8 rounded-[28px] border border-white/60 bg-white/70 p-6 shadow-[0_18px_50px_rgba(139,92,246,0.12)] backdrop-blur-xl">
  <p className="text-2xl font-semibold leading-[1.4] text-[#20132d]">
    That’s why Movodream built a smarter way to experience Amritsar.
  </p>
</div>
    </div>
    
  </div>
</section>

{/* LOCAL GURU SECTION */}
<section className="relative overflow-hidden bg-[#fbf7ff] px-6 py-24 md:px-12">
  <div className="absolute left-[-140px] top-20 h-[420px] w-[420px] rounded-full bg-[#d946ef]/15 blur-[130px]" />
  <div className="absolute right-[-140px] bottom-10 h-[420px] w-[420px] rounded-full bg-[#8b5cf6]/15 blur-[130px]" />

  <div className="relative z-10 mx-auto max-w-[1400px]">
    <div className="mb-16 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#d946ef]">
        Local Guru System
      </p>

      <h2 className="text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#20132d] md:text-7xl">
        AI Finds.{" "}
        <span className="bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
          Locals Perfect.
        </span>
      </h2>

      <p className="mx-auto mt-6 max-w-[680px] text-lg leading-8 text-[#6b5a7d]">
        Movodream blends AI intelligence with real local recommendations, so your
        trip feels smoother, smarter, personal and authentic.
      </p>
    </div>

    <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
      {/* LEFT */}
      <div className="rounded-[38px] border border-[#eadcff] bg-white/65 p-6 shadow-[0_25px_80px_rgba(139,92,246,0.1)] backdrop-blur-2xl">
        <div className="relative overflow-hidden rounded-[30px]">
          <img
            src="/tourist-chaos.jpg"
            alt="Generic tourist experience"
            className="h-[420px] w-full object-cover grayscale-[40%] transition duration-700 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#16051f]/85 via-[#16051f]/25 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 overflow-hidden rounded-[24px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl">
            <div className="guru-slider flex">
              {[
                ["Random Blogs", "Too many suggestions. No clear journey."],
                ["Tourist Traps", "Crowded places waste time and energy."],
                ["No Local Context", "Most plans miss the real Amritsar."],
              ].map((slide, index) => (
                <div key={index} className="min-w-full">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
                    Generic Tourist Route
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    {slide[0]}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {slide[1]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CENTER ARROW */}
      <div className="hidden lg:flex">
        <div className="guru-arrow flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] text-3xl font-bold text-white shadow-[0_20px_60px_rgba(217,70,239,0.35)]">
          →
        </div>
      </div>

      {/* RIGHT */}
      <div className="relative rounded-[38px] border border-white/70 bg-white/80 p-6 shadow-[0_35px_100px_rgba(217,70,239,0.18)] backdrop-blur-2xl">
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#d946ef]/25 blur-[70px]" />

        <div className="relative overflow-hidden rounded-[30px]">
          <img
            src="/local-experience.jpg"
            alt="Movodream local experience"
            className="h-[420px] w-full object-cover transition duration-700 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#16051f]/85 via-[#16051f]/20 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 overflow-hidden rounded-[24px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl">
            <div className="guru-slider flex">
              {[
                ["AI Intelligence", "Understands your mood, time and travel style."],
                ["Local Picks", "Adds hidden cafés, stories and cultural moments."],
                ["Smart Route", "Turns Amritsar into a smooth personal journey."],
              ].map((slide, index) => (
                <div key={index} className="min-w-full">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
                    Movodream Local Guru
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    {slide[0]}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {slide[1]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* PERSONALIZED JOURNEY PLANNER */}
<section
  id="journey-plan"
  className="relative overflow-hidden bg-[#fbf7ff] px-6 py-24 md:px-12"
>
  <div className="absolute left-[-120px] top-20 h-[420px] w-[420px] rounded-full bg-[#d946ef]/15 blur-[130px]" />
  <div className="absolute right-[-120px] bottom-20 h-[420px] w-[420px] rounded-full bg-[#8b5cf6]/15 blur-[130px]" />

  <div className="relative z-10 mx-auto grid max-w-[1400px] items-stretch gap-16 lg:grid-cols-[0.9fr_1.1fr]">
    {/* LEFT */}
    <div>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#d946ef]">
        AI Local Planner
      </p>

      <h2 className="max-w-[680px] text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#20132d] md:text-7xl">
        Design Your{" "}
        <span className="bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
          Amritsar Journey.
        </span>
      </h2>

      <p className="mt-7 max-w-[560px] text-lg leading-8 text-[#6b5a7d]">
        A few quick choices. Movodream turns your vibe, budget and travel style
        into a deeply local Amritsar experience.
      </p>
      <div className="mt-6 rounded-[28px] border border-[#eadcff] bg-gradient-to-r from-white to-[#fcf3ff] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef]">
          AI is curating
        </p>

        <p className="mt-3 text-lg font-semibold leading-8 text-[#352145]">
          Crafting a soulful Amritsar journey with hidden cafés, local food spots and meaningful cultural moments.
        </p>
      </div>

      <div className="mt-10 rounded-[34px] border border-white/70 bg-white/70 p-6 shadow-[0_24px_70px_rgba(139,92,246,0.14)] backdrop-blur-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef]">
          Live Journey Preview
        </p>

        <div className="mt-5 space-y-4">
          {[
            `Budget: ${planner.Budget}`,
            `Vibe: ${planner.Vibe}`,
            `Food: ${planner.Food}`,
            `Duration: ${planner.Duration}`,
            `Style: ${planner.Style}`,
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-xs font-bold text-white">
                {index + 1}
              </span>
              <p className="font-semibold text-[#352145]">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* RIGHT PLANNER */}
<div className="relative flex h-full flex-col justify-between rounded-[44px] border border-white/70 bg-white/75 p-7 shadow-[0_35px_100px_rgba(217,70,239,0.18)] backdrop-blur-2xl">
      <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#d946ef]/25 blur-[70px]" />

      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef]">
            Personalize
          </p>
          <h3 className="mt-2 text-3xl font-semibold text-[#20132d]">
            Tell us your travel style
          </h3>
        </div>

        <span className="rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] px-4 py-2 text-xs font-semibold text-white">
          AI Guided
        </span>
      </div>

      {[
        {
          title: "Budget",
          options: ["₹999", "₹1,999", "₹2,999", "VIP"],
        },
        {
          title: "Vibe",
          options: ["Spiritual", "Food Trail", "Hidden Culture", "Photography"],
        },
        {
          title: "Food",
          options: ["Punjabi Food", "Street Food", "Cafés", "No Preference"],
        },
        {
          title: "Duration",
          options: ["1 Day", "2 Days", "3 Days", "Weekend"],
        },
        {
          title: "Style",
          options: ["Solo", "Couple", "Family", "Friends"],
        },
      ].map((group, index) => (
        <div key={index} className="mb-5">
          <h4 className="mb-4 text-lg font-semibold text-[#20132d]">
            {group.title}
          </h4>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {group.options.map((option, i) => (
              <button
                key={i}
                type="button"
                onClick={() =>
                  setPlanner((prev) => ({
                    ...prev,
                    [group.title]: option,
                  }))
                }
                className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-1 ${
                  planner[group.title as keyof typeof planner] === option
                    ? "border-[#d946ef] bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-white shadow-[0_18px_45px_rgba(217,70,239,0.22)]"
                    : "border-[#eadcff] bg-white/80 text-[#4b355f] shadow-[0_10px_30px_rgba(139,92,246,0.07)] hover:border-[#d946ef]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}

      

      <button className="group mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] px-8 py-4 text-base font-semibold text-white shadow-[0_20px_60px_rgba(217,70,239,0.35)] transition hover:scale-[1.02]">
        Generate My Journey
        <ArrowUpRight
          size={20}
          className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </button>
    </div>
  </div>
</section>

<section className="relative overflow-hidden bg-[#fbf7ff] py-28">
  <div className="mx-auto max-w-[1450px] px-6 md:px-12">

    <div className="mb-20 text-center">
      <h2 className="mx-auto max-w-[1100px] text-5xl font-semibold leading-[1] tracking-[-0.05em] text-[#20132d] md:text-7xl">
        Travelers didn’t just visit Amritsar.
        <span className="bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
          {" "}They felt it.
        </span>
      </h2>
    </div>

    <div
      key={activeSet}
      className="grid gap-8 md:grid-cols-3 animate-[fadeUp_1s_ease]"
    >
      {experienceSets[activeSet].map((item, index) => (
        <div
          key={index}
          className="group overflow-hidden rounded-[38px] border border-white/70 bg-white/80 p-5 shadow-[0_30px_80px_rgba(139,92,246,0.12)] backdrop-blur-2xl"
        >
          <div className="relative overflow-hidden rounded-[30px]">
            <img
              src={item.img}
              alt={item.name}
              className="h-[520px] w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#120818]/90 via-[#120818]/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <div className="mb-4 inline-flex rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl">
                {item.place}
              </div>

              <h3 className="text-3xl font-semibold text-white">
                {item.name}
              </h3>

              <p className="mt-4 text-lg leading-8 text-white/80">
                “{item.text}”
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>

  </div>
</section>

{/* PLANS SECTION */}
<section
  id="plans"
  className="relative overflow-hidden bg-[#fbf7ff] px-6 py-24 md:px-12"
>
  <div className="absolute left-[-140px] top-20 h-[420px] w-[420px] rounded-full bg-[#d946ef]/15 blur-[130px]" />
  <div className="absolute right-[-140px] bottom-20 h-[420px] w-[420px] rounded-full bg-[#8b5cf6]/15 blur-[130px]" />

  <div className="relative z-10 mx-auto max-w-[1400px]">
    <div className="mb-14 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#d946ef]">
        Choose Your Travel Style
      </p>

      <h2 className="mx-auto max-w-[1000px] text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#20132d] md:text-7xl">
        Find the plan that fits
        <span className="bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
          {" "}your Amritsar journey.
        </span>
      </h2>
    </div>

    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      {/* LEFT SELECTOR */}
      <div className="space-y-5">
        {plans.map((plan, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActivePlan(index)}
            className={`w-full rounded-[32px] border p-6 text-left transition duration-500 hover:-translate-y-2 ${
              activePlan === index
                ? "border-[#d946ef]/40 bg-white shadow-[0_28px_90px_rgba(217,70,239,0.22)]"
                : "border-white/70 bg-white/65 shadow-[0_18px_60px_rgba(139,92,246,0.08)]"
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef]">
                  {plan.label}
                </p>

                <h3 className="text-3xl font-semibold text-[#20132d]">
                  {plan.title}
                </h3>
              </div>

              <div className="text-right">
                <p className="text-xs font-semibold text-[#8a7a99]">
                  Starting
                </p>
                <p className="text-3xl font-bold text-[#20132d]">
                  {plan.price}
                </p>
              </div>
            </div>

            <p className="mt-4 text-base leading-7 text-[#6b5a7d]">
              Best for: {plan.bestFor}
            </p>

            <div className="mt-5 flex items-center justify-between">
              <span
                className={`text-sm font-semibold transition ${
                  activePlan === index ? "text-[#d946ef]" : "text-[#8a7a99]"
                }`}
              >
                {activePlan === index ? "Currently viewing" : "View details"}
              </span>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                  activePlan === index
                    ? "bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-white"
                    : "bg-[#f4ebff] text-[#8a7a99]"
                }`}
              >
                →
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* RIGHT DETAILS */}
      <div
        key={activePlan}
        className="rounded-[42px] border border-white/70 bg-white/80 p-6 shadow-[0_35px_110px_rgba(139,92,246,0.16)] backdrop-blur-2xl animate-[fadeUp_.7s_ease]"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[#d946ef]">
              Recommended For
            </p>

            <h3 className="max-w-[720px] text-4xl font-semibold leading-[1] tracking-[-0.05em] text-[#20132d] md:text-5xl">
              {plans[activePlan].title}
            </h3>
          </div>

          <span className="rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] px-5 py-3 text-sm font-semibold text-white">
            {plans[activePlan].price}
          </span>
        </div>

        <div className="rounded-[30px] bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] p-[1px]">
          <div className="rounded-[29px] bg-white/95 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef]">
              Who is it best for?
            </p>

            <p className="mt-3 text-xl font-semibold leading-[1.35] text-[#20132d]">
              {plans[activePlan].bestFor}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-[26px] border border-[#eadcff] bg-[#fcf7ff] p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef]">
              Travel Vibe
            </p>

            <p className="mt-3 text-lg font-semibold text-[#352145]">
              {plans[activePlan].vibe}
            </p>
          </div>

          <div className="rounded-[26px] border border-[#eadcff] bg-[#fcf7ff] p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef]">
              Experience
            </p>

            <p className="mt-3 text-lg font-semibold text-[#352145]">
              {plans[activePlan].description}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef]">
            What’s included
          </p>

          <div className="grid gap-3 md:grid-cols-2">
            {plans[activePlan].highlights.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-2xl border border-[#eadcff] bg-white/75 px-5 py-3 text-sm font-semibold text-[#352145]"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#ec4899]" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <a
          href="#journey-plan"
          className="mt-8 flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] px-8 py-4 text-base font-semibold text-white shadow-[0_20px_60px_rgba(217,70,239,0.32)] transition hover:scale-[1.02]"
        >
          Personalize This Plan
        </a>
      </div>
    </div>
  </div>
</section>

{/* FINAL CTA SECTION */}
<section className="relative overflow-hidden bg-[#fbf7ff] px-6 py-28 md:px-12">
  {/* GLOWS */}
  <div className="absolute left-[-140px] top-10 h-[420px] w-[420px] rounded-full bg-[#d946ef]/15 blur-[130px]" />
  <div className="absolute right-[-140px] bottom-0 h-[420px] w-[420px] rounded-full bg-[#8b5cf6]/15 blur-[130px]" />

  <div className="relative z-10 mx-auto max-w-[1300px] overflow-hidden rounded-[48px] border border-white/60 bg-white/70 p-10 shadow-[0_40px_120px_rgba(139,92,246,0.16)] backdrop-blur-3xl md:p-16">
    
    {/* BG IMAGE */}
    <div className="absolute inset-0 opacity-[0.08]">
      <img
        src="/golden-temple.jpg"
        alt=""
        className="h-full w-full object-cover"
      />
    </div>

    {/* TOP BADGE */}
    <div className="relative mb-8 flex justify-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#d946ef]/20 bg-white/80 px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef] shadow-[0_10px_35px_rgba(217,70,239,0.12)] backdrop-blur-xl">
        <span className="h-2 w-2 rounded-full bg-[#d946ef]" />
        Your Journey Starts Here
      </div>
    </div>

    {/* HEADING */}
    <div className="relative text-center">
      <h2 className="mx-auto max-w-[1000px] text-5xl font-semibold leading-[1] tracking-[-0.06em] text-[#20132d] md:text-7xl">
        Don’t just visit Amritsar.
        <span className="bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] bg-clip-text text-transparent">
          {" "}Experience it like a local.
        </span>
      </h2>

      <p className="mx-auto mt-8 max-w-[760px] text-lg leading-9 text-[#6b5a7d] md:text-xl">
        Personalized journeys, hidden local experiences, cultural moments and
        smarter planning — all crafted around your travel style.
      </p>
    </div>

    {/* CTA BUTTONS */}
    <div className="relative mt-12 flex flex-wrap items-center justify-center gap-5">
      <a
        href="#journey-plan"
        className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] px-8 py-5 text-base font-semibold text-white shadow-[0_20px_60px_rgba(217,70,239,0.35)] transition duration-300 hover:scale-[1.03]"
      >
        Personalize Your Trip
        <HiArrowUpRight className="text-xl transition group-hover:translate-x-1 group-hover:-translate-y-1" />
      </a>

      <a
        href="#plans"
        className="rounded-full border border-[#eadcff] bg-white/80 px-8 py-5 text-base font-semibold text-[#20132d] shadow-[0_15px_40px_rgba(139,92,246,0.1)] backdrop-blur-xl transition duration-300 hover:bg-white hover:shadow-[0_20px_60px_rgba(139,92,246,0.18)]"
      >
        Explore Plans
      </a>
    </div>

    {/* MINI STATS */}
    <div className="relative mt-16 grid gap-5 border-t border-[#eadcff] pt-10 md:grid-cols-3">
      {[
        ["AI-Powered", "Smart local planning"],
        ["Hidden Experiences", "Beyond tourist routes"],
        ["Personalized", "Built around your vibe"],
      ].map((item, index) => (
        <div
          key={index}
          className="rounded-[28px] border border-white/60 bg-white/60 p-6 shadow-[0_15px_40px_rgba(139,92,246,0.08)] backdrop-blur-xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d946ef]">
            {item[0]}
          </p>

          <p className="mt-3 text-xl font-semibold leading-[1.4] text-[#20132d]">
            {item[1]}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* FOOTER */}
<footer className="relative overflow-hidden bg-[#07030d] px-6 pb-8 pt-16 text-white md:px-12">
    {/* GLOWS */}
  <div className="absolute left-[-180px] top-10 h-[420px] w-[420px] rounded-full bg-[#d946ef]/15 blur-[140px]" />
  <div className="absolute right-[-160px] bottom-0 h-[420px] w-[420px] rounded-full bg-[#8b5cf6]/15 blur-[140px]" />

  <div className="relative z-10 mx-auto max-w-[1400px]">
    {/* TOP */}
<div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">

      {/* LEFT */}
      <div>
        <img
          src="/movodream.png"
          alt="Movodream"
          className="h-24 w-auto object-contain"
        />

        <p className="mt-8 max-w-[420px] text-[17px] leading-9 text-white/65">
          AI-powered local travel experiences designed to make Amritsar feel
          smoother, more personal and deeply memorable.
        </p>

        {/* SOCIALS */}
        <div className="mt-8">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-white/40">
            Follow Us
          </p>

          <div className="flex items-center gap-4">
            {[
              {
                icon: <FaInstagram />,
                link: "#",
              },
              {
                icon: <FaYoutube />,
                link: "#",
              },
              {
                icon: <FaFacebookF />,
                link: "#",
              },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="group flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[18px] text-white/70 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        
      </div>

      {/* EXPLORE */}
      <div>
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#d946ef]">
          Explore
        </p>

        <div className="space-y-5">
          {[
            "Home",
            "Experiences",
            "Journey Planner",
            "Plans",
            "Testimonials",
          ].map((item, index) => (
            <a
              key={index}
              href="#"
              className="block text-[17px] font-medium text-white/65 transition duration-300 hover:translate-x-1 hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* CONTACT */}
      <div>
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#d946ef]">
          Contact
        </p>

        <div className="space-y-5 text-[17px] text-white/65">
          <p>Amritsar, Punjab</p>
          <p>hello@movodream.com</p>
          <p>+91 98765 43210</p>
        </div>
      </div>

      {/* NEWSLETTER */}
      <div>
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#d946ef]">
          Stay Updated
        </p>

        <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
          <p className="text-base leading-8 text-white/60">
            Get hidden local experiences, cultural guides and curated travel
            inspiration from Amritsar.
          </p>

          <div className="mt-6 flex items-center gap-3 rounded-full border border-white/10 bg-black/20 p-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full bg-transparent px-4 text-sm text-white placeholder:text-white/35 focus:outline-none"
            />

            <button className="rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] px-5 py-3 text-sm font-semibold text-white transition hover:scale-105">
              Join
            </button>
          </div>
          
        </div>
        {/* POWERED BY */}
<div className="mt-10">
  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-white/40">
    Powered By
  </p>

  <div className="flex items-center gap-4">
    <a
      href="#"
      className="flex items-center justify-center"    >
      <img
        src="/fabulousmedia.png"
        alt="Fabulous Media"
        className="h-8 w-8 object-contain"
      />
    </a>

    <a
      href="#"
className="flex items-center justify-center"
    >
      <img
        src="/gocommercially.png"
        alt="Go Commercially"
        className="h-8 w-8 object-contain"
      />
    </a>
  </div>
</div>
      </div>
    </div>

    {/* BOTTOM */}
    <div className="flex flex-col items-center justify-between gap-6 pt-8 text-sm text-white/35 md:flex-row">
      <p>© 2026 Movodream. Crafted for meaningful journeys.</p>

      <div className="flex items-center gap-6">
        <a href="#" className="transition hover:text-white">
          Privacy Policy
        </a>

        <a href="#" className="transition hover:text-white">
          Terms & Conditions
        </a>
      </div>
    </div>
  </div>
</footer>

    </main>
  );
}