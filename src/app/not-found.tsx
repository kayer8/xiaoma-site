import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[760px] flex-col items-start px-4 py-24 sm:px-6">
      <p className="text-sm font-medium text-[#1447E6]">404</p>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        这个页面找不到了
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        页面可能已经调整地址或内容下线。你可以回到首页，或者去看看我们最新整理的名片使用文章。
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[#1447E6] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1039B8]"
        >
          返回首页
        </Link>
        <Link
          href="/news"
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 hover:border-[#1447E6] hover:text-[#1447E6]"
        >
          浏览新闻动态
        </Link>
      </div>
    </section>
  );
}
