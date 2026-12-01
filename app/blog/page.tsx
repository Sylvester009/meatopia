import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowDown, ArrowRight, BookOpen} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Meatopia Blog | Guides for Better Everyday Cooking',
  description:
    'Practical guides from Meatopia on choosing meat by weight, storing it safely, and selecting cuts for your meals.',
};

const articles = [
  {
    id: 'buying-meat-by-weight',
    category: 'Shopping guide',
    readTime: '3 min read',
    title: 'Buying meat by weight: a simple planning guide',
    summary:
      'A few things to consider when choosing quantities for a recipe, a family meal, or your weekly shop.',
    paragraphs: [
      'Start with the dish you are planning and the number of people you expect to serve. The right amount depends on the recipe, what else is on the table, and whether the cut includes bone.',
      'Check the weight options and product details before adding an item to your cart. Comparing the available weights can help you choose an amount that suits your meal plan and budget.',
      'If you are buying for more than one meal, think about how you will store each portion when it arrives. Keeping planned portions separate makes it easier to use what you need and store the rest safely.',
    ],
  },
  {
    id: 'storing-meat-safely',
    category: 'Kitchen basics',
    readTime: '3 min read',
    title: 'Fresh from delivery: storing meat safely at home',
    summary:
      'Simple kitchen habits that help keep raw meat separate and properly chilled after you bring it home.',
    paragraphs: [
      'When your order arrives, put meat in the refrigerator or freezer promptly. Keep it covered and separate from ready-to-eat foods to avoid drips or cross-contamination.',
      'Wash your hands, utensils, and work surfaces after handling raw meat. Use separate boards for raw ingredients and foods that will be eaten without further cooking.',
      'Thaw frozen meat in the refrigerator rather than leaving it out at room temperature, and cook it thoroughly before serving. Follow local food-safety guidance for storage times and cooking temperatures.',
    ],
  },
  {
    id: 'bone-in-or-boneless',
    category: 'Choosing a cut',
    readTime: '2 min read',
    title: 'Bone-in or boneless: which cut suits your dish?',
    summary:
      'The best choice depends on your recipe, preparation time, and the way you like to serve a meal.',
    paragraphs: [
      'Bone-in cuts work well in many slow-cooked dishes, soups, and stews. They can bring a hearty character to a meal, though they may need more time to cook and take up more space on the plate.',
      'Boneless cuts are convenient to portion and prepare. They can be a practical choice for quick cooking, grilling, or recipes where you want easy-to-serve pieces.',
      'There is no single right answer. Check the product description, think about your cooking method, and choose the option that best fits the dish you have in mind.',
    ],
  },
];

export default function BlogPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#f7f9f5] px-4 py-16 sm:py-20 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            The Meatopia Journal
          </p>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-black leading-tight text-[#131811] sm:text-5xl">
              Useful notes for your kitchen.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#52634c]">
              Explore practical guides to choosing cuts, planning portions, and
              handling meat safely at home.
            </p>
            <a
              href="#latest-articles"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-[#162210] transition hover:opacity-90"
            >
              Browse the guides
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="latest-articles"
        className="scroll-mt-24 px-4 py-16 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-primary" aria-hidden="true" />
            <h2 className="text-2xl font-black text-[#131811]">
              Guides and kitchen notes
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {articles.map(article => (
              <article
                key={article.id}
                className="flex flex-col rounded-2xl border border-[#e2e8e2] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-wider text-[#6f8961]">
                  <span>{article.category}</span>
                  <span className="shrink-0">{article.readTime}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold leading-snug text-[#131811]">
                  {article.title}
                </h3>
                <p className="mt-3 flex-1 leading-7 text-[#52634c]">
                  {article.summary}
                </p>
                <Link
                  href={`#${article.id}`}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-[#4a6741] hover:text-primary"
                >
                  Read guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f9f5] px-4 py-16 lg:px-20">
        <div className="mx-auto max-w-3xl space-y-8">
          {articles.map(article => (
            <article
              key={article.id}
              id={article.id}
              className="scroll-mt-24 rounded-2xl border border-[#e2e8e2] bg-white p-6 sm:p-8"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                {article.category} · {article.readTime}
              </p>
              <h2 className="mt-3 text-2xl font-black leading-snug text-[#131811]">
                {article.title}
              </h2>
              <div className="mt-5 space-y-4 leading-7 text-[#52634c]">
                {article.paragraphs.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}