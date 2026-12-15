import type { JSX } from "react";
import { LuTrendingUp, LuFlame, LuClock, LuEye } from "react-icons/lu";
import { AiOutlineHeart } from "react-icons/ai";
import { Skeleton } from "@/shared/ui";
import type { TrendingPost } from "@/features/articles/api/articleApi";

interface TrendingTopicsColumnProps {
  topics: TrendingPost[];
  isLoading: boolean;
  searchQuery: string;
  onSelectTopic: (topic: TrendingPost) => void;
}

export function TrendingTopicsColumn({
  topics,
  isLoading,
  searchQuery,
  onSelectTopic,
}: TrendingTopicsColumnProps): JSX.Element {
  return (
    <div className="p-4 sm:p-5 flex flex-col min-w-0 bg-white">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600">
            <LuTrendingUp className="w-4 h-4" />
          </span>
          <h3 className="text-xs sm:text-sm font-bold text-text uppercase tracking-wider flex items-center gap-1.5">
            Trending Topics
            <LuFlame className="w-3.5 h-3.5 text-orange-500 shrink-0" />
          </h3>
        </div>
        {!isLoading && topics.length > 0 && (
          <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
            Hot
          </span>
        )}
      </div>

      <p className="text-[11px] text-text/50 mb-3">Click any topic to read its discussion.</p>

      <div className="flex-1 overflow-y-auto pr-1 max-h-64 sm:max-h-80 space-y-2.5 scrollbar-thin">
        {isLoading ? (
          <div className="space-y-3 py-1">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-border/40 space-y-2 bg-slate-50/50"
              >
                <Skeleton variant="text" width="80%" height={14} />
                <Skeleton variant="text" width="50%" height={10} />
              </div>
            ))}
          </div>
        ) : topics.length === 0 ? (
          <div className="py-8 text-center text-xs text-text/50 space-y-1">
            <p className="font-semibold text-text/70">No trending topics</p>
            <p className="text-[11px]">
              {searchQuery
                ? `No trending topics matching "${searchQuery}"`
                : "No trending topics found at this time."}
            </p>
          </div>
        ) : (
          topics.map((topic) => {
            const authorHandle = topic.author?.userName || topic.author?.name;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onSelectTopic(topic)}
                className="w-full text-left p-3 rounded-xl border border-border/70 hover:border-primary/50 hover:bg-primary/5 transition-all duration-150 cursor-pointer group flex flex-col gap-1.5 shadow-2xs"
              >
                <h4 className="text-xs sm:text-sm font-semibold text-text group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                  {topic.title}
                </h4>

                <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[11px] text-text/50">
                  {authorHandle ? (
                    <span className="font-medium text-text/70 truncate max-w-30">
                      @{authorHandle}
                    </span>
                  ) : null}

                  {typeof topic.viewCount === "number" && (
                    <span className="flex items-center gap-1">
                      <LuEye className="w-3 h-3" />
                      <span>{topic.viewCount}</span>
                    </span>
                  )}

                  {typeof topic.likeCount === "number" && (
                    <span className="flex items-center gap-1">
                      <AiOutlineHeart className="w-3 h-3" />
                      <span>{topic.likeCount}</span>
                    </span>
                  )}

                  {typeof topic.readingTimeMinutes === "number" && topic.readingTimeMinutes > 0 && (
                    <span className="flex items-center gap-1 ml-auto">
                      <LuClock className="w-3 h-3" />
                      <span>{topic.readingTimeMinutes}m</span>
                    </span>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
