import type { JSX } from "react";
import { Link } from "react-router-dom";
import { Card, Avatar, Button } from "@/shared/ui";
import type { AuthorInfo } from "@/features/articles/api/articleApi";
import type { UserProfile } from "@/features/profile/types/profile.types";
import { useAuthorArticlesCount } from "@/features/articles/hooks/useAuthorArticlesCount";
import {
  DEFAULT_AUTHOR_NAME,
  formatCompany,
  getAuthorStatNumber,
} from "@/features/articles/utils/authorCard";

export interface AuthorCardProps {
  authorId?: string;
  authorName?: string;
  authorAvatar?: string;
  authorRole?: string;
  company?: string;
  authorBio?: string;
  articlesCount?: number | string | UserProfile;
  articlesCounts?: number | string | UserProfile;
  followersCount?: number | string;
  followingCount?: number | string;
  isAuthor?: boolean;
  author?: AuthorInfo | null;
}

function AuthorStat({ value, label }: { value: number; label: string }): JSX.Element {
  return (
    <div>
      <span className="font-bold text-slate-900">{value}</span>{" "}
      <span className="font-medium text-slate-500">{label}</span>
    </div>
  );
}

export function AuthorCard({
  authorId,
  authorName = DEFAULT_AUTHOR_NAME,
  authorAvatar,
  authorRole,
  company,
  authorBio,
  articlesCount,
  articlesCounts,
  followersCount,
  followingCount,
  isAuthor = false,
  author,
}: AuthorCardProps): JSX.Element {
  const displayName = author?.name || author?.userName || authorName || DEFAULT_AUTHOR_NAME;
  const displayAvatar = author?.avatarUrl ?? authorAvatar;
  const displayRole = authorRole ?? "Community Author";
  const displayCompany = formatCompany(company);
  const displayBio =
    authorBio || "Building accessible, resilient, and performant web applications.";

  const targetAuthorId = author?.id || authorId;

  const providedArticles = getAuthorStatNumber(
    articlesCount,
    articlesCounts,
    author?.articlesCount,
    author?.totalArticles,
    author?.totalPosts,
    author?.postsCount,
    author?.postCount,
  );
  const fetchedArticlesCount = useAuthorArticlesCount({
    authorId: targetAuthorId,
    authorName,
    isAuthor,
    providedCount: providedArticles,
  });

  const totalArticles = providedArticles || getAuthorStatNumber(fetchedArticlesCount);
  const totalFollowers = getAuthorStatNumber(author?.totalFollowers, followersCount);
  const totalFollowing = getAuthorStatNumber(author?.totalFollowed, followingCount);

  const profileUrl = isAuthor
    ? "/profile"
    : targetAuthorId
      ? `/profile/${targetAuthorId}`
      : "/profile";

  return (
    <Card
      variant="default"
      padding="md"
      className="rounded-2xl border-border/80 bg-white text-text shadow-xs font-inter"
    >
      <h3 className="mb-4 text-base font-bold tracking-tight text-slate-900">About the author</h3>

      <div className="mb-4 flex items-center gap-3.5">
        <Avatar
          src={displayAvatar}
          name={displayName}
          size="xl"
          shape="circle"
          href={profileUrl}
          className="h-14 w-14 shrink-0 ring-1 ring-border/80 shadow-xs sm:h-16 sm:w-16"
        />

        <div className="min-w-0 flex-1">
          <Link
            to={profileUrl}
            className="rounded-xs hover:underline focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary"
          >
            <h4 className="truncate text-base font-bold leading-snug text-slate-900">
              {displayName}
            </h4>
          </Link>

          <p className="mt-0.5 truncate text-xs font-medium leading-tight text-slate-600">
            {displayRole}
          </p>

          {displayCompany && (
            <p className="mt-0.5 truncate text-xs leading-tight text-slate-500">{displayCompany}</p>
          )}
        </div>
      </div>

      <p className="mb-4 text-xs leading-relaxed text-slate-700 sm:text-sm">{displayBio}</p>

      <div className="mb-5 flex items-center gap-4 text-xs">
        <AuthorStat value={totalArticles} label="Articles" />
        <AuthorStat value={totalFollowers} label="Followers" />
        <AuthorStat value={totalFollowing} label="Following" />
      </div>

      <Button
        href={profileUrl}
        variant="outline"
        size="md"
        fullWidth
        className="rounded-xl border-blue-400 py-2 font-semibold text-blue-600 transition-colors hover:border-blue-500 hover:bg-blue-50/60"
      >
        View profile
      </Button>
    </Card>
  );
}

export default AuthorCard;
