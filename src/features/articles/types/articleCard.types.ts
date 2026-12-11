import type { ArticleCardActions } from "@/features/articles/hooks/useArticleCardActions";
import type { ArticleStatusLabel } from "@/features/articles/utils/articleCard";

/** Everything a card layout needs, already resolved by ArticleCard. */
export interface ArticleCardView {
  title: string;
  excerpt: string;
  tagNames: string[];
  coverImage?: string;
  authorName: string;
  authorAvatar?: string;
  authorHref?: string;
  authorMeta: string;
  statusLabel: ArticleStatusLabel | null;
  readTimeMinutes: number;
  isBookmarked: boolean;
  selectedTag?: string;
  onTagClick?: (tag: string) => void;
  actions: ArticleCardActions;
}
