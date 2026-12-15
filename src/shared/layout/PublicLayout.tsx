import { useEffect, useRef, type JSX } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "@/shared/layout";
import NavBar from "@/shared/layout/NavBar";

const PublicLayout = (): JSX.Element => {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isWriteArticlePage =
    location.pathname === "/articles/new" ||
    location.pathname.startsWith("/articles/new") ||
    /^\/articles\/[^/]+\/edit\/?$/.test(location.pathname);

  const isProfilePage =
    location.pathname === "/profile" || location.pathname.startsWith("/profile");

  const isArticleViewPage = /^\/articles\/[^/]+/.test(location.pathname);

  const isResourcesPage =
    location.pathname === "/resources" || location.pathname.startsWith("/resources");

  const shouldHideSidebar =
    isWriteArticlePage || isProfilePage || isArticleViewPage || isResourcesPage;

  const isHomePage = location.pathname === "/";

  const shouldCollapseSidebar = !isHomePage;

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-background">
      <NavBar />

      <div className="flex flex-1 overflow-hidden">
        {!shouldHideSidebar && (
          <Sidebar
            key={location.pathname}
            defaultCollapsed={shouldCollapseSidebar}
            className="shrink-0 h-full max-h-full"
          />
        )}

        <main
          ref={mainRef}
          className={
            isResourcesPage
              ? "flex-1 overflow-y-auto hover-scrollbar p-0"
              : shouldHideSidebar
                ? "flex-1 overflow-y-auto hover-scrollbar p-2 sm:p-4 md:p-6"
                : "flex-1 overflow-y-auto hover-scrollbar p-4 sm:p-6 md:p-8 pb-20 md:pb-8"
          }
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PublicLayout;
