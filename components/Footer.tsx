import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#e2e8e2] bg-white py-12 px-4 lg:px-20">
      <div className="max-w-7xl mx-auto mb-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="flex items-center gap-3 rounded-xl bg-[#f7f9f5] p-5">
          <span className="material-symbols-outlined text-primary text-3xl">
            local_shipping
          </span>
          <div>
            <h3 className="font-bold text-[#131811]">
              Fast Delivery
            </h3>
            <p className="text-sm text-[#6f8961]">
              Fast delivery in Ibadan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-[#f7f9f5] p-5">
          <span className="material-symbols-outlined text-primary text-3xl">
            verified
          </span>
          <div>
            <h3 className="font-bold text-[#131811]">
              Hygienically Processed
            </h3>
            <p className="text-sm text-[#6f8961]">
              Clean and hygienically processed meat
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-[#f7f9f5] p-5">
          <span className="material-symbols-outlined text-primary text-3xl">
            emoji_events
          </span>
          <div>
            <h3 className="font-bold text-[#131811]">
              No. 1 Nigeria Meat Shop
            </h3>
            <p className="text-sm text-[#6f8961]">
              Quality meat you can trust
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="size-6
                             bg-primary/70 rounded-lg flex items-center justify-center">
              <Image
                src="https://res.cloudinary.com/dvvnb3ig1/image/upload/v1770144656/ut6qrgi4jlsndsflxddf.jpg"
                alt="logo"
                width={100}
                height={100}
                className="rounded-lg"
              />
            </div>
            <h2 className="text-[#131811] text-xl font-bold">Meatopia</h2>
          </div>
          <p className="text-[#6f8961] text-sm leading-relaxed">
            Nigeria&apos;s premium meat hub. Quality, ethics, and
            transparency in every cut.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-primary">
            Explore
          </h4>
          <ul className="flex flex-col gap-2 text-sm text-[#6f8961]">
            <li>
              <Link className="hover:text-primary transition-colors" href="/">
                Shop
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary transition-colors" href="/about">
                About Meatopia
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary transition-colors" href="/blog">
                Blog
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary transition-colors" href="/special-events">
                Special events
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-primary">
            Get in Touch
          </h4>
          <ul className="flex flex-col gap-2 text-sm text-[#6f8961]">
            <li>
              <a href="tel:+2348151780267" className="hover:text-primary transition-colors">
                0815 178 0267
              </a>
            </li>
            <li>
              <a href="mailto:Meatopia.ng@gmail.com" className="hover:text-primary transition-colors">
                Meatopia.ng@gmail.com
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="https://maps.app.goo.gl/dcXLrpHiSErRiMNV6"
                target="_blank"
                rel="noopener noreferrer"
              >
                No 18, Kajola Bus Stop, Beside Elife Pharmacy, Agbowo, Ibadan
              </a>

            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-primary">
            Newsletter
          </h4>
          <div className="flex gap-2">
            <input
              className="bg-[#f2f4f0] py-2 px-1 border-none rounded-lg text-sm flex-1 focus:ring-primary"
              placeholder="Enter email"
              type="email"
            />
            <button className="bg-primary text-[#162210] font-bold px-4 rounded-lg text-sm">
              Join
            </button>
          </div>
          <div className="flex gap-4 mt-6">
            <span className="material-symbols-outlined text-[#6f8961] hover:text-primary cursor-pointer">
              social_leaderboard
            </span>
            <span className="material-symbols-outlined text-[#6f8961] hover:text-primary cursor-pointer">
              camera
            </span>
            <span className="material-symbols-outlined text-[#6f8961] hover:text-primary cursor-pointer">
              play_circle
            </span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-[#f2f4f0] text-center">
        <p className="text-xs text-[#6f8961]">
          © 2026 Meatopia Premium Meats. All prices in Nigerian Naira (₦).
          Sourced ethically from local farms.
        </p>
      </div>
    </footer>
  )
}
