import type { JSX } from "react";
import { useArticleCardActions } from "@/features/articles/hooks/useArticleCardActions";
import {
  formatCardDate,
  getArticleStatusLabel,
  type ArticleStatusInput,
} from "@/features/articles/utils/articleCard";
import { ArticleCardVertical } from "@/features/articles/components/article-card/ArticleCardVertical";
import { ArticleCardHorizontal } from "@/features/articles/components/article-card/ArticleCardHorizontal";
import type { ArticleCardView } from "@/features/articles/types/articleCard.types";

export interface ArticleCardProps {
  id: string;
  authorId?: string;
  title: string;
  excerpt: string;
  tagNames: string[];
  coverImage?: string;
  authorName?: string;
  authorAvatar?: string;
  authorRole?: string;
  /** When true, turns the author avatar into a clickable link */
  isAvatarLink?: boolean;
  /** Optional custom URL for the avatar link (defaults to /profile/:authorId or /profile) */
  authorLink?: string;
  /** Custom navigation destination URL when card is clicked (defaults to /articles/:id or /articles/:id/edit if isEditable) */
  targetHref?: string;
  /** When true, clicking card navigates to edit mode /articles/:id/edit */
  isEditable?: boolean;
  status?: ArticleStatusInput;
  createdAt: string;
  readTimeMinutes?: number;
  likes?: number;
  comments?: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  onLike?: (id: string) => Promise<void>;
  onBookmark?: () => void;
  /** Currently selected tag to highlight with a glow effect */
  selectedTag?: string;
  onTagClick?: (tag: string) => void;
  /** "horizontal" = feed list row · "vertical" = grid card */
  variant?: "horizontal" | "vertical";
}

export function ArticleCard({
  id,
  authorId,
  title,
  excerpt,
  tagNames,
  coverImage,
  authorName = "DevSpace Author",
  authorAvatar,
  authorRole,
  isAvatarLink = false,
  authorLink,
  targetHref,
  isEditable = false,
  status,
  createdAt,
  readTimeMinutes = 4,
  likes = 0,
  comments = 0,
  isLiked = false,
  isBookmarked = false,
  onLike,
  onBookmark,
  selectedTag,
  onTagClick,
  variant = "horizontal",
}: ArticleCardProps): JSX.Element {
  const destinationHref = targetHref || (isEditable ? `/articles/${id}/edit` : `/articles/${id}`);
  const actions = useArticleCardActions({
    id,
    destinationHref,
    likes,
    comments,
    isLiked,
    onLike,
    onBookmark,
  });

  const isAvatarLinkEnabled = Boolean(isAvatarLink || authorLink);
  const authorHref = authorLink || (authorId ? `/profile/${authorId}` : "/profile");
  const formattedDate = formatCardDate(createdAt);

  const view: ArticleCardView = {
    title,
    excerpt,
    tagNames,
    coverImage,
    authorName: authorName || "DevSpace Author",
    authorAvatar,
    authorHref: isAvatarLinkEnabled ? authorHref : undefined,
    authorMeta: [authorRole, formattedDate].filter(Boolean).join(" · ") || formattedDate,
    statusLabel: getArticleStatusLabel(status),
    readTimeMinutes,
    isBookmarked,
    selectedTag,
    onTagClick,
    actions,
  };

  return variant === "vertical" ? (
    <ArticleCardVertical view={view} />
  ) : (
    <ArticleCardHorizontal view={view} />
  );
}

export default ArticleCard;
