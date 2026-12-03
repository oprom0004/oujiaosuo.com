import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getPublishedScheduledArticles,
  getScheduledArticleBySlug,
} from '@/src/lib/scheduled';
import { GatewayTrigger } from '@/src/features/DownloadGateway/GatewayContext';

export const dynamicParams = false;

export function generateStaticParams() {
  const published = getPublishedScheduledArticles();
  if (published.length === 0) {
    return [{ slug: '__placeholder__' }];
  }
  return published.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getScheduledArticleBySlug(slug);
  if (!article) {
    return {
      title: '页面未找到 - 欧易OKX下载中心',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: `https://oujiaosuo.com/${article.slug}/`,
    },
  };
}

export default async function ScheduledArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getScheduledArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = getPublishedScheduledArticles()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 6);

  return (
    <article className="max-w-4xl mx-auto px-4 py-10 text-slate-800">
      <nav aria-label="面包屑" className="text-sm text-slate-500 mb-6 flex flex-wrap gap-2">
        <Link href="/" className="hover:text-blue-600">首页</Link>
        <span>/</span>
        <Link href="/ouyi-app" className="hover:text-blue-600">欧易APP下载</Link>
        <span>/</span>
        <span className="text-slate-700">{article.primaryKeyword}</span>
      </nav>

      <header className="mb-8 pb-6 border-b border-slate-200">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 bg-blue-50 px-3 py-1 rounded-full mb-3">
          <span>{article.primaryKeyword}</span>
          <span>·</span>
          <time dateTime={article.publishDate}>更新于 {article.publishDate}</time>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug mb-4">
          {article.h1}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed mb-6">{article.lead}</p>
        <div className="flex flex-wrap gap-3">
          <GatewayTrigger className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors cursor-pointer">
            获取欧易安卓 / APP 下载入口
          </GatewayTrigger>
          <Link
            href="/ouyi-xiazai"
            className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-lg transition-colors"
          >
            查看全部下载方式
          </Link>
        </div>
      </header>

      <div className="space-y-8">
        {article.sections.map((sec, idx) => (
          <section key={idx} className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">{sec.h2}</h2>
            <div className="space-y-3 text-slate-700 leading-relaxed">
              {sec.paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="mt-4 space-y-2 list-disc list-inside text-slate-700">
                {sec.bullets.map((b, bi) => (
                  <li key={bi}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {article.steps && article.steps.length > 0 && (
          <section className="bg-slate-50 rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              {article.primaryKeyword}操作步骤清单
            </h2>
            <ol className="space-y-4">
              {article.steps.map((st, si) => (
                <li key={si} className="flex gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
                    {si + 1}
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900">{st.title}</div>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{st.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {article.faqs && article.faqs.length > 0 && (
          <section className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">常见问题解答</h2>
            <div className="space-y-4">
              {article.faqs.map((faq, fi) => (
                <div key={fi} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                  <h3 className="font-semibold text-slate-900 mb-1.5">{faq.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="pt-4">
            <h2 className="text-lg font-bold text-slate-900 mb-3">更多欧易 / OKX 实用指南</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/${r.slug}/`}
                  className="block p-4 rounded-lg border border-slate-200 hover:border-blue-400 transition-colors"
                >
                  <div className="text-xs text-slate-400 mb-1">{r.publishDate}</div>
                  <div className="font-medium text-slate-800 line-clamp-2">{r.h1}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
