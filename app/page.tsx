"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Sparkles, Menu } from "lucide-react";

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

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % places.length);
    }, 3000);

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

          <div className="hidden items-center gap-9 text-sm font-medium text-[#5d4a73] md:flex">
            <a>Our plans</a>
            <a>Experiences</a>
            <a>Places</a>
          </div>

          <button className="hidden rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(217,70,239,0.35)] md:block">
            Personalize Your Trip
          </button>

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
              <button className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#ec4899] px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_45px_rgba(217,70,239,0.35)] transition hover:scale-[1.03]">
                Start Your Journey
                <ArrowUpRight
                  size={18}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <button className="rounded-full border border-[#b878ff]/25 bg-white/70 px-7 py-4 text-sm font-semibold text-[#20132d] shadow-[0_12px_35px_rgba(139,92,246,0.12)] backdrop-blur-xl transition hover:bg-white">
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

    {/* RIGHT COLLAGE */}
    <div className="relative h-[760px]">
      
      {/* BIG IMAGE */}
      <div className="absolute right-10 top-0 w-[300px] overflow-hidden rounded-[36px] shadow-[0_40px_90px_rgba(0,0,0,0.18)] transition duration-500 hover:-translate-y-2">
        <img
          src="/golden-night.jpg"
          alt=""
          className="h-[500px] w-full object-cover"
        />
      </div>

      {/* LEFT SMALL */}
      <div className="absolute left-0 top-20 w-[250px] overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(0,0,0,0.15)] rotate-[-5deg] transition duration-500 hover:-translate-y-2">
        <img
          src="/street.jpg"
          alt=""
          className="h-[320px] w-full object-cover"
        />
      </div>

      {/* BOTTOM LEFT */}
      <div className="absolute left-12 bottom-12 w-[280px] overflow-hidden rounded-[30px] shadow-[0_30px_70px_rgba(0,0,0,0.18)] rotate-[4deg] transition duration-500 hover:-translate-y-2">
        <img
          src="/food.jpg"
          alt=""
          className="h-[260px] w-full object-cover"
        />
      </div>

      {/* SMALL RIGHT */}
      <div className="absolute bottom-10 right-0 w-[200px] overflow-hidden rounded-[26px] shadow-[0_30px_70px_rgba(0,0,0,0.18)] rotate-[6deg] transition duration-500 hover:-translate-y-2">
        <img
          src="/culture.jpg"
          alt=""
          className="h-[220px] w-full object-cover"
        />
      </div>

      {/* GLASS CARD */}
      <div className="absolute left-[180px] top-[300px] rounded-[28px] border border-white/40 bg-white/60 px-8 py-6 backdrop-blur-2xl shadow-[0_20px_60px_rgba(139,92,246,0.18)]">
        <p className="text-sm uppercase tracking-[0.24em] text-[#d946ef]">
          Real Amritsar
        </p>

        <p className="mt-3 max-w-[240px] text-2xl font-semibold leading-[1.2] text-[#20132d]">
          Go beyond checklist travel.
        </p>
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

    </main>
  );
}