import Link from "next/link";
import {
  ArrowRight,
  Sprout,
  ShieldCheck,
  ShoppingBag,
  Calculator,
  ScanLine,
  MapPin,
  Clock,
  Phone,
  Truck,
  Star,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative bg-kabras-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left z-10">
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-kabras-lime/20 text-kabras-forest font-semibold text-sm mb-6 border border-kabras-lime/30">
              <MapPin className="w-4 h-4" />
              Malava Shopping Centre · Kakamega County
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-kabras-forest leading-tight mb-6">
              Smarter Farming.
              <br />
              Better Yields.
              <br />
              <span className="text-kabras-emerald">Stronger Futures.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
              Kabras Agrovet is Malava's trusted source for certified seeds,
              fertilizers, animal health products, and farm tools — backed by
              AI-powered agronomy advice built for Western Kenya farmers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="/shop"
                className="bg-kabras-forest text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-kabras-emerald transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" /> Shop Agrovet
              </Link>
              <Link
                href="/smartfarm"
                className="bg-white text-kabras-forest border-2 border-kabras-forest/10 px-8 py-4 rounded-xl font-bold text-lg hover:border-kabras-forest transition-colors flex items-center justify-center gap-2"
              >
                Ask SmartFarm AI <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="flex-1 relative hidden md:block">
            <div className="w-full h-[500px] bg-kabras-forest rounded-3xl overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-kabras-forest/80 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          {[
            { icon: Star, label: "Trusted by 2,000+ farmers" },
            { icon: MapPin, label: "Malava · Kakamega" },
            { icon: Truck, label: "Same-day local delivery" },
            { icon: ShieldCheck, label: "KEBS-certified stock" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-kabras-forest font-medium"
            >
              <Icon className="w-4 h-4 text-kabras-emerald" />
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-kabras-forest mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From planting to harvest, Kabras Agrovet provides the digital
              tools and physical inputs you need to maximize your farm's
              potential.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<ScanLine className="w-8 h-8 text-kabras-emerald" />}
              title="AI Crop Scanner"
              description="Upload a photo of a sick plant and get instant, AI-powered diagnosis and treatment recommendations."
              link="/scanner"
            />
            <FeatureCard
              icon={<Calculator className="w-8 h-8 text-kabras-emerald" />}
              title="Smart Calculators"
              description="Know exactly how much fertilizer or seed you need for your land before you spend a single shilling."
              link="/tools"
            />
            <FeatureCard
              icon={<Sprout className="w-8 h-8 text-kabras-emerald" />}
              title="Farm Management"
              description="Track your crops, livestock, and expenses. Generate a full seasonal calendar tailored to your location."
              link="/my-farm"
            />
          </div>
        </div>
      </section>

      {/* VISIT US SECTION */}
      <section className="py-24 bg-kabras-cream/60">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div className="rounded-3xl overflow-hidden border border-gray-200 h-80 bg-kabras-cream relative">
            <iframe
              title="Kabras Agrovet location — Malava, Kakamega"
              src="https://www.google.com/maps?q=Malava,+Kakamega,+Kenya&output=embed"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-kabras-forest mb-4">
              Visit our shop in Malava
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Walk in, talk to our agronomists, and get the right inputs for
              your farm. We're right in the heart of Malava town, easily
              accessible from Kakamega, Webuye, and Bungoma.
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-kabras-emerald mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-kabras-forest">Address</p>
                  <p className="text-gray-600">
                    Malava Shopping Centre, Webuye–Kakamega Rd, Kakamega County
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-kabras-emerald mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-kabras-forest">Opening hours</p>
                  <p className="text-gray-600">
                    Mon–Sat 7:00 AM – 7:00 PM · Sun 9:00 AM – 2:00 PM
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-kabras-emerald mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-kabras-forest">
                    Call or WhatsApp
                  </p>
                  <p className="text-gray-600">
                    +254 700 000 000 {/* REPLACE with your real number */}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* TRUST / CTA SECTION */}
      <section className="py-24 bg-kabras-forest text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ShieldCheck className="w-16 h-16 text-kabras-lime mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Premium Inputs. Expert Advice.
          </h2>
          <p className="text-lg text-white/80 mb-10">
            We only stock certified seeds, fertilizers, and veterinary products.
            Pair them with our expert AI to guarantee a bountiful harvest.
          </p>
          <Link
            href="/register"
            className="inline-block bg-kabras-lime text-kabras-forest px-10 py-4 rounded-xl font-bold text-lg hover:bg-white transition-colors"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  link,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}) {
  return (
    <Link
      href={link}
      className="group bg-kabras-cream p-8 rounded-2xl border border-gray-100 hover:shadow-md hover:border-kabras-emerald/30 transition-all"
    >
      <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-kabras-forest mb-3">{title}</h3>
      <p className="text-gray-600 mb-6 line-clamp-3">{description}</p>
      <span className="text-kabras-emerald font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
        Explore <ArrowRight className="w-4 h-4" />
      </span>
    </Link>
  );
}