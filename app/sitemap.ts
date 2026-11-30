import type {MetadataRoute} from 'next';
import {createClient} from '@supabase/supabase-js';
import getSiteControlSettings from '@/lib/siteControlSettings.server';

export const dynamic = 'force-dynamic';

function dateOnly(value?: string | null): string {
  const parsedDate = value ? new Date(value) : new Date();
  const date = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
  return date.toISOString().slice(0, 10);
}

function latestDate(values: Array<string | null | undefined>): string {
  const timestamps = values
    .filter((value): value is string => Boolean(value))
    .map(value => new Date(value).getTime())
    .filter(timestamp => Number.isFinite(timestamp));

  return timestamps.length
    ? dateOnly(new Date(Math.max(...timestamps)).toISOString())
    : dateOnly();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const {seo} = await getSiteControlSettings();
  let siteOrigin: URL;

  try {
    siteOrigin = new URL(seo.canonicalUrl);
  } catch {
    console.error('Cannot generate sitemap: canonical URL is invalid.');
    return [];
  }

  const today = dateOnly();
  const entries: MetadataRoute.Sitemap = [
    {
      url: siteOrigin.toString(),
      lastModified: today,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: new URL('/special-events', siteOrigin).toString(),
      lastModified: today,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    console.error('Cannot add product URLs to sitemap: public Supabase configuration is missing.');
    return entries;
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {persistSession: false, autoRefreshToken: false},
  });
  const productsResult = await supabase
    .from('products')
    .select('slug, updated_at');
  let products = productsResult.data;

  if (productsResult.error) {
    console.error('Unable to fetch product update dates for sitemap:', productsResult.error.message);
    const fallbackProducts = await supabase.from('products').select('slug');
    if (fallbackProducts.error) {
      console.error('Unable to add product URLs to sitemap:', fallbackProducts.error.message);
      return entries;
    }
    products = (fallbackProducts.data || []).map(product => ({
      ...product,
      updated_at: null,
    }));
  }

  const [eventsResult, settingsResult] = await Promise.all([
    supabase
      .from('Events')
      .select('updatedAt')
      .eq('isActive', true),
    supabase
      .from('site_control_settings')
      .select('updated_at')
      .eq('id', 'global')
      .maybeSingle(),
  ]);

  if (eventsResult.error) {
    console.error('Unable to fetch event update dates for sitemap:', eventsResult.error.message);
  }
  if (settingsResult.error) {
    console.error('Unable to fetch site settings update date for sitemap:', settingsResult.error.message);
  }

  const settingsUpdatedAt = settingsResult.data?.updated_at;
  const productsUpdatedAt = (products || []).map(product => product.updated_at);
  const eventsUpdatedAt = (eventsResult.data || []).map(event => event.updatedAt);
  const homeLastModified = latestDate([settingsUpdatedAt, ...productsUpdatedAt]);
  const eventsLastModified = latestDate([settingsUpdatedAt, ...eventsUpdatedAt]);

  entries[0].lastModified = homeLastModified;
  entries[1].lastModified = eventsLastModified;

  return entries.concat(
    (products || []).map(({slug, updated_at}) => ({
      url: new URL(`/product/${encodeURIComponent(slug)}`, siteOrigin).toString(),
      lastModified: latestDate([settingsUpdatedAt, updated_at]),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))
  );
}
