import type { JSX } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { FiMessageCircle, FiMoreHorizontal } from "react-icons/fi";
import { LuBookmark, LuBookmarkCheck, LuClock } from "react-icons/lu";
import { Avatar } from "@/shared/ui";
import { CoverImage } from "@/features/articles/components/article-card/CoverImage";
import { DifficultyDots } from "@/features/articles/components/article-card/DifficultyDots";
import { ArticleStatusBadge } from "@/features/articles/components/article-card/ArticleStatusBadge";
import { ArticleTagList } from "@/features/articles/components/article-card/ArticleTagList";
import type { ArticleCardView } from "@/features/articles/types/articleCard.types";

export function ArticleCardHorizontal({ view }: { view: ArticleCardView }): JSX.Element {
  const { actions } = view;

  return (
    <article
      onClick={actions.handleCardClick}
      onKeyDown={actions.handleCardKeyDown}
      tabIndex={0}
      role="article"
      aria-label={view.title}
      className="bg-white border border-border rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md hover:border-border/80 transition-all duration-200 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <Avatar src={view.authorAvatar} name={view.authorName} size="sm" href={view.authorHref} />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-text">{view.authorName}</p>
            <p className="text-xs text-text/50">{view.authorMeta}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {view.statusLabel && <ArticleStatusBadge status={view.statusLabel} className="text-xs" />}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="p-1.5 rounded-lg text-text/40 hover:text-text hover:bg-slate-100 transition-colors"
            aria-label="More options"
          >
            <FiMoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex items-start gap-4 sm:gap-5">
        <div className="flex-1 min-w-0 space-y-2">
          <h2 className="text-sm sm:text-base font-bold text-text line-clamp-2 group-hover:text-primary transition-colors leading-snug">
            {view.title}
          </h2>

          <p className="text-xs sm:text-sm text-text/60 line-clamp-2 sm:line-clamp-3 leading-relaxed">
            {view.excerpt}
          </p>

          {view.tagNames.length > 0 && (
            <ArticleTagList
              tags={view.tagNames}
              selectedTag={view.selectedTag}
              onTagClick={view.onTagClick}
              className="flex flex-wrap gap-1.5 pt-1"
              tagClassName="px-2.5 py-0.5 rounded-full text-xs transition-all duration-300"
              unselectedClassName="border border-border text-text/70 hover:border-primary hover:text-primary"
            />
          )}
        </div>

        <div className="shrink-0 hidden sm:block">
          <CoverImage
            src={view.coverImage}
            alt={view.title}
            className="w-36 h-24 sm:w-44 sm:h-28 rounded-xl group-hover:opacity-90 transition-opacity"
          />
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/60">
        <div className="flex items-center gap-3 sm:gap-4 text-text/50">
          <button
            type="button"
            onClick={actions.handleLike}
            disabled={actions.isLiking}
            className={`flex items-center gap-1.5 transition-colors disabled:opacity-50 ${
              actions.hasLiked ? "text-red-500" : "hover:text-red-500"
            }`}
            aria-label={actions.hasLiked ? "Unlike article" : "Like article"}
          >
            {actions.hasLiked ? (
              <AiFillHeart className="w-4 h-4" />
            ) : (
              <AiOutlineHeart className="w-4 h-4" />
            )}
            <span className="text-xs font-medium">{actions.likeCount}</span>
          </button>

          <button
            type="button"
            className="flex items-center gap-1.5 hover:text-primary transition-colors"
            aria-label="View comments"
          >
            <FiMessageCircle className="w-4 h-4" />
            <span className="text-xs font-medium">{actions.commentCount}</span>
          </button>

          <button
            type="button"
            onClick={actions.handleBookmark}
            className={`flex items-center gap-1.5 transition-colors ${
              view.isBookmarked ? "text-primary" : "hover:text-primary"
            }`}
            aria-label={view.isBookmarked ? "Remove bookmark" : "Save article"}
          >
            {view.isBookmarked ? (
              <LuBookmarkCheck className="w-4 h-4" />
            ) : (
              <LuBookmark className="w-4 h-4" />
            )}
            <span className="text-xs font-medium hidden sm:inline">
              {view.isBookmarked ? "Saved" : "Save"}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-text/50">
          <LuClock className="w-3.5 h-3.5 hidden sm:block" />
          <span className="hidden sm:inline">{view.readTimeMinutes} min read</span>
          <span className="sm:hidden text-[11px]">{view.readTimeMinutes}m</span>
          <DifficultyDots readingTime={view.readTimeMinutes} />
        </div>
      </div>
    </article>
  );
}
