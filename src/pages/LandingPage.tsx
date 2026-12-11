import React, { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  Leaf,
  Syringe,
  Wallet,
  Wheat,
  X,
} from 'lucide-react';
import { STITCH_IMAGES } from '../data/seedData';
import { useBioHerd } from '../context/BioHerdContext';
import { SmartImage } from '../components/SmartImage';

export const LandingPage: React.FC = () => {
  const { navigate, farmProfile, updateFarmProfile } = useBioHerd();
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | null>(null);
  const [formFarmName, setFormFarmName] = useState(farmProfile.farmName);
  const [formOwnerName, setFormOwnerName] = useState(farmProfile.ownerName);
  const [formDistrict, setFormDistrict] = useState(farmProfile.district);
  const [connectMessage, setConnectMessage] = useState<string | null>(null);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authModalMode === 'signup' && formFarmName.trim() && formOwnerName.trim()) {
      updateFarmProfile({
        ...farmProfile,
        farmName: formFarmName.trim(),
        ownerName: formOwnerName.trim(),
        district: formDistrict.trim() || farmProfile.district,
      });
    }
    setAuthModalMode(null);
    navigate('dashboard');
  };

  return (
    <div className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a href="#home" className="flex items-center gap-3 shrink-0 whitespace-nowrap">
            <div className="w-10 h-10 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
              <Leaf className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface block leading-tight">
                BioHerd
              </span>
              <span className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary block leading-tight">
                Livestock Care
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="font-label text-[14px] font-semibold text-light-primary dark:text-dark-primary whitespace-nowrap shrink-0"
            >
              Home
            </a>
            <a
              href="#about"
              className="font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#services"
              className="font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#features"
              className="font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#contact"
              className="font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setAuthModalMode('login')}
              className="shrink-0 inline-flex items-center justify-center px-3 py-2 sm:px-4 rounded-md text-light-primary dark:text-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors font-label text-[14px] font-semibold whitespace-nowrap"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => setAuthModalMode('signup')}
              className="shrink-0 inline-flex items-center justify-center px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity shadow-sm font-label text-[14px] font-semibold whitespace-nowrap"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="py-12 lg:py-16 bg-light-surface dark:bg-dark-surface">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container">
                <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-[12px] font-semibold">
                  Built for Bangladesh Dairy &amp; Livestock Farms
                </span>
              </div>

              <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] font-bold tracking-[-0.02em] text-light-on-surface dark:text-dark-on-surface text-balance">
                Smart Livestock Management Starts Here.
              </h1>

              <p className="text-[16px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
                BioHerd helps farmers across Bangladesh track individual animal health, never miss a
                vaccination, connect with verified veterinarians, and monitor daily milk yield and
                farm profitability in one simple platform.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity shadow-sm font-label text-[14px] font-semibold whitespace-nowrap"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-primary-container dark:hover:bg-dark-surface-container transition-colors font-label text-[14px] font-semibold whitespace-nowrap"
                >
                  Explore Features
                </a>
              </div>

              <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Smarter Farming. Healthier Livestock. Better Future.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-md">
                <SmartImage
                  src={STITCH_IMAGES.heroFarmerCattle}
                  alt="Bangladeshi dairy farmer standing beside healthy Holstein Friesian cattle on a green farm"
                  fallbackType="farm"
                  fallbackLabel="Gazipur Dairy Farm"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section
          id="about"
          className="py-12 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-y border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col gap-1">
              <span className="font-display text-[32px] sm:text-[36px] leading-[44px] font-bold text-light-primary dark:text-dark-primary tabular-nums">
                12,400+
              </span>
              <span className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Registered Bangladeshi farms
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[32px] sm:text-[36px] leading-[44px] font-bold text-light-primary dark:text-dark-primary tabular-nums">
                85,200+
              </span>
              <span className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Cattle, goats &amp; buffaloes tracked
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[32px] sm:text-[36px] leading-[44px] font-bold text-light-primary dark:text-dark-primary tabular-nums">
                420+
              </span>
              <span className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Verified veterinary doctors
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[32px] sm:text-[36px] leading-[44px] font-bold text-light-primary dark:text-dark-primary tabular-nums">
                98.4%
              </span>
              <span className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                On-time vaccination completion
              </span>
            </div>
          </div>
        </section>

        {/* Main Features Section */}
        <section id="features" className="py-16 bg-light-surface dark:bg-dark-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-12 flex flex-col gap-3">
              <h2 className="font-headline text-[28px] leading-[36px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
                Everything you need to run a healthy, profitable farm
              </h2>
              <p className="text-[16px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Designed for both smallholder family farms and commercial dairy operations across all
                64 districts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              <button
                type="button"
                onClick={() => navigate('livestock')}
                className="text-left h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-4 hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <div className="w-11 h-11 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <ClipboardList className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Digital Herd Profiles
                </h3>
                <p className="text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Assign unique IDs to every cow, goat, sheep, or buffalo with breed, weight, and
                  daily milk yield logs.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigate('vaccinations')}
                className="text-left h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-4 hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <div className="w-11 h-11 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Syringe className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Vaccination Calendar
                </h3>
                <p className="text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Automated reminders for FMD, Anthrax, Black Quarter, and PPR doses so your herd
                  stays protected year-round.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigate('feeding')}
                className="text-left h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-4 hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <div className="w-11 h-11 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Wheat className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Smart Feeding Guide
                </h3>
                <p className="text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Balanced daily ration recommendations by species, age, and lactation stage to boost
                  milk output and weight gain.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigate('finance')}
                className="text-left h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-4 hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <div className="w-11 h-11 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Wallet className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Farm Finance Ledger
                </h3>
                <p className="text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Track milk sales, cattle sales, feed costs, and veterinary bills in BDT (৳) with
                  clear monthly profit reports.
                </p>
              </button>
            </div>
          </div>
        </section>

        {/* How BioHerd Works Section */}
        <section className="py-16 bg-light-surface-container-low dark:bg-dark-surface-container-low border-y border-light-outline-variant dark:border-dark-outline-variant">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-12 flex flex-col gap-3">
              <h2 className="font-headline text-[28px] leading-[36px] font-bold text-light-on-surface dark:text-dark-on-surface">
                How BioHerd Works
              </h2>
              <p className="text-[16px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Start managing your farm digitally in three straightforward steps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-3">
                <span className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary">
                  Step 1
                </span>
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Register Your Herd
                </h3>
                <p className="text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Add your cattle, goats, or buffaloes in minutes with tag IDs, breed details, and
                  baseline weights.
                </p>
              </div>
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-3">
                <span className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary">
                  Step 2
                </span>
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Log Health &amp; Daily Yield
                </h3>
                <p className="text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Record morning and evening milk production, follow vaccination reminders, and spot
                  early health alerts.
                </p>
              </div>
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-3">
                <span className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary">
                  Step 3
                </span>
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Connect with Experts
                </h3>
                <p className="text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Book on-farm or video consultations with licensed Bangladeshi veterinarians whenever
                  an animal needs care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Veterinary Services Section */}
        <section id="services" className="py-16 bg-light-surface dark:bg-dark-surface">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-sm">
                <SmartImage
                  src={STITCH_IMAGES.vetServiceBanner}
                  alt="Licensed Bangladeshi veterinarian examining a healthy dairy cow inside a clean farm shed"
                  fallbackType="vet"
                  fallbackLabel="Veterinary Care"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-5">
              <h2 className="font-headline text-[28px] leading-[36px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
                Trusted Veterinary Care, On-Farm or Online
              </h2>
              <p className="text-[16px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Browse verified veterinary doctors by district and specialization, view transparent
                consultation fees in Taka, and share your animal&apos;s complete medical history
                before the appointment.
              </p>
              <ul className="flex flex-col gap-3">
                <li className="flex items-center gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[14px] text-light-on-surface dark:text-dark-on-surface">
                    Registered DVM &amp; livestock specialists across Bangladesh
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[14px] text-light-on-surface dark:text-dark-on-surface">
                    Emergency triage, artificial insemination &amp; nutrition advice
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[14px] text-light-on-surface dark:text-dark-on-surface">
                    Digital prescriptions saved directly to each animal&apos;s profile
                  </span>
                </li>
              </ul>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('veterinary')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity shadow-sm font-label text-[14px] font-semibold"
                >
                  Find a Veterinarian
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Farmer Testimonials */}
        <section className="py-16 bg-light-surface-container-low dark:bg-dark-surface-container-low border-t border-light-outline-variant dark:border-dark-outline-variant">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-10 flex flex-col gap-2">
              <h2 className="font-headline text-[28px] leading-[36px] font-bold text-light-on-surface dark:text-dark-on-surface">
                Trusted by Farmers Across Bangladesh
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
                <p className="text-[14px] leading-[22px] text-light-on-surface dark:text-dark-on-surface">
                  &ldquo;Before BioHerd, we kept vaccination dates in a paper notebook and often
                  missed boosters. Now my 32 dairy cows stay healthy and milk yield is up
                  14%.&rdquo;
                </p>
                <div>
                  <p className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    Rafiqul Islam
                  </p>
                  <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Padma Dairy Farm · Sirajganj
                  </p>
                </div>
              </article>

              <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
                <p className="text-[14px] leading-[22px] text-light-on-surface dark:text-dark-on-surface">
                  &ldquo;Booking Dr. Nusrat through BioHerd saved two of my Black Bengal goats
                  during monsoon season. Having all treatment notes in one place is a huge
                  relief.&rdquo;
                </p>
                <div>
                  <p className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    Salma Begum
                  </p>
                  <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Green Valley Goat Farm · Bogura
                  </p>
                </div>
              </article>

              <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
                <p className="text-[14px] leading-[22px] text-light-on-surface dark:text-dark-on-surface">
                  &ldquo;The Farm Finance ledger clearly shows how much we spend on concentrate feed
                  versus monthly milk income. It made our commercial farm much easier to
                  manage.&rdquo;
                </p>
                <div>
                  <p className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    Mizanur Rahman
                  </p>
                  <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Karnaphuli Agro · Chattogram
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-light-inverse-surface dark:bg-dark-surface-dim text-light-inverse-on-surface dark:text-dark-on-surface py-12"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-headline text-[18px] font-semibold text-white">
              BioHerd Livestock Care
            </span>
            <p className="text-[14px] text-light-inverse-on-surface/80 dark:text-dark-on-surface-variant max-w-md">
              Smarter Farming. Healthier Livestock. Better Future. Connecting farmers,
              veterinarians, and livestock experts across Bangladesh.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-[14px] font-semibold text-white">Contact</span>
            <span className="text-[13px] text-light-inverse-on-surface/80 dark:text-dark-on-surface-variant">
              House 18, Road 7, Banani, Dhaka 1213
            </span>
            <span className="text-[13px] text-light-inverse-on-surface/80 dark:text-dark-on-surface-variant">
              support@bioherd.com.bd
            </span>
            <span className="text-[13px] text-light-inverse-on-surface/80 dark:text-dark-on-surface-variant tabular-nums">
              +880 1711-004820
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-[14px] font-semibold text-white">Connect</span>
            {['Facebook', 'YouTube', 'LinkedIn'].map((channel) => (
              <button
                key={channel}
                type="button"
                onClick={() =>
                  setConnectMessage(
                    `BioHerd ${channel} community updates are shared weekly with registered farms across all 64 districts.`
                  )
                }
                className="text-left text-[13px] text-light-inverse-on-surface/80 dark:text-dark-on-surface-variant hover:text-white transition-colors"
              >
                {channel}
              </button>
            ))}
          </div>
        </div>
        {connectMessage && (
          <div className="max-w-7xl mx-auto px-6 mt-6">
            <div className="rounded-md bg-white/10 px-4 py-2.5 flex items-center justify-between gap-4 text-[13px] text-white">
              <span>{connectMessage}</span>
              <button
                type="button"
                onClick={() => setConnectMessage(null)}
                className="text-white/80 hover:text-white"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
        <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[13px] text-light-inverse-on-surface/70 dark:text-dark-on-surface-variant">
            © 2026 BioHerd Livestock Care. All rights reserved.
          </span>
          <span className="text-[13px] text-light-inverse-on-surface/70 dark:text-dark-on-surface-variant">
            English · বাংলা (Coming Soon)
          </span>
        </div>
      </footer>

      {/* Log In / Sign Up Modal */}
      {authModalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
        >
          <div className="w-full max-w-md rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
              <h2
                id="auth-modal-title"
                className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                {authModalMode === 'login' ? 'Log In to BioHerd' : 'Register Your Farm'}
              </h2>
              <button
                type="button"
                onClick={() => setAuthModalMode(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-md text-light-on-surface-variant hover:bg-light-surface-container"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-6 flex flex-col gap-4">
              {authModalMode === 'login' ? (
                <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-3">
                  <SmartImage
                    src={STITCH_IMAGES.farmerAvatar}
                    alt={farmProfile.ownerName}
                    fallbackType="farmer"
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <p className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {farmProfile.ownerName}
                    </p>
                    <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {farmProfile.farmName} · {farmProfile.district}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      Farm Name
                    </span>
                    <input
                      type="text"
                      required
                      value={formFarmName}
                      onChange={(e) => setFormFarmName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      Owner Full Name
                    </span>
                    <input
                      type="text"
                      required
                      value={formOwnerName}
                      onChange={(e) => setFormOwnerName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      District
                    </span>
                    <input
                      type="text"
                      value={formDistrict}
                      onChange={(e) => setFormDistrict(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px]"
                    />
                  </label>
                </>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:opacity-90 transition-opacity"
              >
                {authModalMode === 'login' ? 'Enter Farmer Dashboard' : 'Create Farm & Continue'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
