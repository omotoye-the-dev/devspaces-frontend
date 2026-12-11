import type { JSX } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { FiMessageCircle } from "react-icons/fi";
import { LuBookmark, LuBookmarkCheck, LuClock } from "react-icons/lu";
import { Avatar } from "@/shared/ui";
import { CoverImage } from "@/features/articles/components/article-card/CoverImage";
import { DifficultyDots } from "@/features/articles/components/article-card/DifficultyDots";
import { ArticleStatusBadge } from "@/features/articles/components/article-card/ArticleStatusBadge";
import { ArticleTagList } from "@/features/articles/components/article-card/ArticleTagList";
import type { ArticleCardView } from "@/features/articles/types/articleCard.types";

export function ArticleCardVertical({ view }: { view: ArticleCardView }): JSX.Element {
  const { actions } = view;

  return (
    <article
      onClick={actions.handleCardClick}
      onKeyDown={actions.handleCardKeyDown}
      tabIndex={0}
      role="article"
      aria-label={view.title}
      className="bg-white border border-border rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-border/80 transition-all duration-200 flex flex-col group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <CoverImage
        src={view.coverImage}
        alt={view.title}
        className="w-full aspect-video group-hover:opacity-90 transition-opacity"
      />

      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Avatar
              src={view.authorAvatar}
              name={view.authorName}
              size="xs"
              href={view.authorHref}
            />
            <div className="leading-tight min-w-0">
              <p className="text-xs font-semibold text-text truncate">{view.authorName}</p>
              <p className="text-[11px] text-text/50 truncate">{view.authorMeta}</p>
            </div>
          </div>

          {view.statusLabel && (
            <ArticleStatusBadge status={view.statusLabel} className="text-[11px] shrink-0" />
          )}
        </div>

        <h2 className="text-sm font-bold text-text line-clamp-2 group-hover:text-primary transition-colors leading-snug">
          {view.title}
        </h2>

        <p className="text-xs text-text/60 line-clamp-2 leading-relaxed flex-1">{view.excerpt}</p>

        {view.tagNames.length > 0 && (
          <ArticleTagList
            tags={view.tagNames.slice(0, 3)}
            selectedTag={view.selectedTag}
            onTagClick={view.onTagClick}
            className="flex flex-wrap gap-1.5"
            tagClassName="px-2 py-0.5 rounded-full text-[11px] transition-all duration-300"
            unselectedClassName="border border-border text-text/60 hover:border-primary hover:text-primary"
          />
        )}

        <div className="flex items-center justify-between pt-2 border-t border-border/60">
          <div className="flex items-center gap-3 text-xs text-text/50">
            <button
              type="button"
              onClick={actions.handleLike}
              disabled={actions.isLiking}
              className={`flex items-center gap-1 transition-colors disabled:opacity-50 ${
                actions.hasLiked ? "text-red-500" : "hover:text-red-500"
              }`}
              aria-label={actions.hasLiked ? "Unlike article" : "Like article"}
            >
              {actions.hasLiked ? (
                <AiFillHeart className="w-3.5 h-3.5" />
              ) : (
                <AiOutlineHeart className="w-3.5 h-3.5" />
              )}
              <span>{actions.likeCount}</span>
            </button>

            <button
              type="button"
              className="flex items-center gap-1 hover:text-primary transition-colors"
              aria-label="View comments"
            >
              <FiMessageCircle className="w-3.5 h-3.5" />
              <span>{actions.commentCount}</span>
            </button>

            <button
              type="button"
              onClick={actions.handleBookmark}
              className={`flex items-center gap-1 transition-colors ${
                view.isBookmarked ? "text-primary" : "hover:text-primary"
              }`}
              aria-label={view.isBookmarked ? "Remove bookmark" : "Bookmark"}
            >
              {view.isBookmarked ? (
                <LuBookmarkCheck className="w-3.5 h-3.5" />
              ) : (
                <LuBookmark className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-text/50">
            <LuClock className="w-3 h-3" />
            <span>{view.readTimeMinutes}m</span>
            <DifficultyDots readingTime={view.readTimeMinutes} />
          </div>
        </div>
      </div>
    </article>
  );
}
