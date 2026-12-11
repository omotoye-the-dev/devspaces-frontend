import type { JSX } from "react";
import { ArticleCard } from "@/features/articles/components/ArticleCard";
import type { Article } from "@/features/articles/api/articleApi";
import { ResourceCard } from "@/features/resources/components/ResourceCard";
import { ResourceLiveSync } from "@/features/resources/components/ResourceLiveSync";
import { mapToResourceCardItem } from "@/features/resources/utils/mapResourceCard";
import type { ResourceCounts, ResourceListItem } from "@/features/resources/types/resources.types";

interface SavedItemsGridProps {
  articles: Article[];
  resources: ResourceListItem[];
  onUnsaveArticle: (id: string) => void;
  onUnsaveResource: (id: string) => void;
  onLiveResourceCounts: (id: string, counts: ResourceCounts) => void;
}

export function SavedItemsGrid({
  articles,
  resources,
  onUnsaveArticle,
  onUnsaveResource,
  onLiveResourceCounts,
}: SavedItemsGridProps): JSX.Element {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {articles.map((article) => (
        <ArticleCard
          key={`article-${article.id}`}
          id={article.id}
          authorId={article.authorId}
          title={article.title}
          excerpt={article.excerpt || ""}
          tagNames={article.tagNames || article.tags || []}
          coverImage={article.coverImageUrl || article.coverImage || undefined}
          authorName={article.author?.name || article.author?.username || article.authorName}
          authorAvatar={article.author?.avatarUrl || undefined}
          createdAt={article.createdAt}
          readTimeMinutes={article.readingTimeMinutes || article.readingTime}
          likes={article.likeCount ?? article.likes ?? 0}
          comments={article.commentCount ?? article.comments ?? 0}
          isBookmarked
          onBookmark={() => onUnsaveArticle(article.id)}
          variant="vertical"
        />
      ))}

      {resources.map((resource) => (
        <div key={`resource-${resource.id}`}>
          <ResourceLiveSync id={resource.id} onCounts={onLiveResourceCounts} />
          <ResourceCard
            resource={mapToResourceCardItem(resource)}
            onBookmark={() => onUnsaveResource(resource.id)}
          />
        </div>
      ))}
    </div>
  );
}
