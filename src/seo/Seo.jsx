import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL, pages, privatePages } from "./pages";

function findPage(pathname) {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  return (
    pages.find((page) => page.path === path) ||
    // inner pages (e.g. /kcalcalculator/stats) belong to their main page
    pages.find((page) => page.path !== "/" && path.startsWith(`${page.path}/`)) || {
      ...(privatePages[path] || privatePages["*"]),
      noindex: true,
    }
  );
}

function setMeta(selector, content) {
  document.head.querySelector(selector)?.setAttribute("content", content);
}

// Keeps title, description and language right while moving between pages
function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = findPage(pathname);
    const url = SITE_URL + (page.path || pathname);

    document.title = page.title;
    document.documentElement.lang = page.lang;
    setMeta('meta[name="robots"]', page.noindex ? "noindex" : "index, follow");
    setMeta('meta[property="og:title"]', page.title);
    setMeta('meta[property="og:url"]', url);
    if (page.description) {
      setMeta('meta[name="description"]', page.description);
      setMeta('meta[property="og:description"]', page.description);
    }
    document.head
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", url);
  }, [pathname]);

  return null;
}

export default Seo;
