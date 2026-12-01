import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight, HeartHandshake, MapPin, ShoppingBasket} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Meatopia | Quality Meat, Made Easy',
  description:
    'Learn about Meatopia, a local online meat shop serving Ibadan with a convenient way to browse and order quality meat.',
};

const values = [
  {
    title: 'Care in every order',
    description:
      'We want choosing meat to feel straightforward, with product details, prices, and weight options available before you order.',
    icon: HeartHandshake,
  },
  {
    title: 'A simpler way to shop',
    description:
      'Browse the catalog, add the cuts and weights you need to your cart, and choose pickup or available home delivery at checkout.',
    icon: ShoppingBasket,
  },
  {
    title: 'Rooted in Ibadan',
    description:
      'Meatopia is based in Agbowo, Ibadan, and focuses on making quality meat easier to order for the community we serve.',
    icon: MapPin,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#f7f9f5] px-4 py-16 sm:py-20 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            About Meatopia
          </p>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-black leading-tight text-[#131811] sm:text-5xl">
              Good food starts with good choices.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#52634c]">
              Meatopia makes it easier to find and order quality meat for
              everyday meals. Browse the catalog, choose the cut and weight
              that suit your cooking, then select pickup or home delivery at
              checkout.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-[#162210] transition hover:opacity-90"
            >
              Explore the shop
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Our approach
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#131811]">
              A more convenient way to shop for meat.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-[#52634c]">
            <p>
              We believe ordering meat should be clear and convenient. Meatopia
              brings product choices, weights, prices, and useful cooking
              details together in one place, so you can plan your shop before
              you reach checkout.
            </p>
            <p>
              From beef and goat to poultry and other selections, the catalog
              is designed to help you find what fits your recipe. Add your
              choices to the cart, review your order, and pay securely online
              or choose store pickup.
            </p>
            <p>
              Based in Agbowo, Ibadan, we serve customers looking for a
              dependable, easy-to-use way to order quality meat.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f9f5] px-4 py-16 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              What matters to us
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#131811]">
              Built around the way you cook and shop.
            </h2>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {values.map(({title, description, icon: Icon}) => (
              <article
                key={title}
                className="rounded-2xl border border-[#e2e8e2] bg-white p-6"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-[#4a6741]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#131811]">{title}</h3>
                <p className="mt-2 leading-7 text-[#52634c]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 text-center lg:px-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-black text-[#131811]">
            Ready to plan your next meal?
          </h2>
          <p className="mt-3 leading-7 text-[#52634c]">
            Browse the catalog and find the cuts and weights that work for you.
          </p>
          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 font-bold text-[#4a6741] hover:text-primary"
          >
            Shop Meatopia
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}