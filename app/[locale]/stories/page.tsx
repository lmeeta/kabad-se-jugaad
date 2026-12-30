import { HeartHandshake, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHero } from "@/components/ui/PageHero";
import { getPublicStories } from "@/lib/content/participation";
import { Link } from "@/lib/i18n/routing";

export const revalidate = 120;

export default async function StoriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "storiesPage" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const stories = await getPublicStories(locale);

  return (
    <div className="space-y-10 pb-10">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("stories")}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {stories.length === 0 ? (
          <div className="glass-surface rounded-3xl border p-8 text-center">
            <HeartHandshake className="mx-auto h-7 w-7 text-pink" aria-hidden="true" />
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-muted sm:text-base">
              {t("empty")}
            </p>
            <Link
              href="/impact"
              className="motion-lift glass-btn-gold mt-5 inline-flex min-h-[44px] items-center rounded-xl px-5 text-sm font-extrabold text-ink"
            >
              {navT("fullDashboard")}
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {stories.map((story) => (
              <article
                key={story.id}
                className="glass-card overflow-hidden rounded-3xl border p-6 sm:p-7"
              >
                {story.imageUrl ? (
                  <div className="mb-5 overflow-hidden rounded-2xl bg-surface">
                    {/* eslint-disable-next-line @next/next/no-img-element -- dynamic Supabase upload URL */}
                    <img
                      src={story.imageUrl}
                      alt={story.imageAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                ) : null}
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-pink">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {story.featuredName ? `${story.featuredName} · ` : ""}
                    {story.locationLabel}
                  </span>
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-ink">
                  {story.title}
                </h2>
                <p className="mt-2 text-base font-medium text-ink/90">{story.summary}</p>
                {story.body ? (
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">
                    {story.body}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
