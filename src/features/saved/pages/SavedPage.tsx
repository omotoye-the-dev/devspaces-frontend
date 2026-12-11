import type { JSX } from "react";
import { DiscussionDetailModal } from "@/features/discussions/components";
import { useSavedPage } from "@/features/saved/hooks/useSavedPage";
import { SavedHeader } from "@/features/saved/components/saved-page/SavedHeader";
import { SavedToolbar } from "@/features/saved/components/saved-page/SavedToolbar";
import { SavedSkeleton } from "@/features/saved/components/saved-page/SavedSkeleton";
import { SavedDiscussionList } from "@/features/saved/components/saved-page/SavedDiscussionList";
import { SavedItemsGrid } from "@/features/saved/components/saved-page/SavedItemsGrid";
import { SavedEmptyState } from "@/features/saved/components/saved-page/SavedEmptyState";

export default function SavedPage(): JSX.Element {
  const page = useSavedPage();
  const { selectedDiscussion, currentUserId } = page;

  return (
    <div className="min-h-full bg-background overflow-y-auto">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-5 sm:space-y-6">
        <SavedHeader totalCount={page.totalCount} />

        <SavedToolbar
          activeTab={page.activeTab}
          onTabChange={page.setActiveTab}
          tabItems={page.tabItems}
          searchQuery={page.searchQuery}
          onSearchChange={page.setSearchQuery}
        />

        {page.isLoading ? (
          <SavedSkeleton />
        ) : page.error ? (
          <div className="py-12 text-center bg-white border border-border rounded-2xl p-8 space-y-3">
            <p className="text-rose-600 font-semibold text-sm">{page.error}</p>
          </div>
        ) : page.visibleCount > 0 ? (
          <div className="space-y-5">
            {page.showDiscussions && page.filteredDiscussions.length > 0 && (
              <SavedDiscussionList
                discussions={page.filteredDiscussions}
                currentUserId={currentUserId}
                onLiveCounts={page.handleLiveDiscussionCounts}
                onOpenDetails={(d) => void page.handleOpenDiscussionDetails(d)}
                onVote={(id, direction) => void page.handleVoteDiscussion(id, direction)}
                onUnsave={(id) => void page.handleUnsaveDiscussion(id)}
                onDelete={(id) => void page.handleDeleteDiscussion(id)}
              />
            )}

            {(page.showArticles || page.showResources) && (
              <SavedItemsGrid
                articles={page.showArticles ? page.filteredArticles : []}
                resources={page.showResources ? page.filteredResources : []}
                onUnsaveArticle={(id) => void page.handleUnsaveArticle(id)}
                onUnsaveResource={(id) => void page.handleUnsaveResource(id)}
                onLiveResourceCounts={page.handleLiveResourceCounts}
              />
            )}
          </div>
        ) : (
          <SavedEmptyState activeTab={page.activeTab} search={page.search} />
        )}
      </div>

      <DiscussionDetailModal
        discussion={selectedDiscussion}
        open={Boolean(selectedDiscussion)}
        onClose={page.closeDiscussion}
        onVote={(id, direction) => void page.handleVoteDiscussion(id, direction)}
        onAddComment={(id, content) => void page.handleAddDiscussionComment(id, content)}
        onVoteComment={(discussionId, commentId, direction) =>
          void page.handleVoteDiscussionComment(discussionId, commentId, direction)
        }
        onToggleBookmark={(id) => void page.handleUnsaveDiscussion(id)}
        onDelete={(id) => void page.handleDeleteDiscussion(id)}
        onDeleteComment={(discussionId, commentId) =>
          void page.handleDeleteDiscussionComment(discussionId, commentId)
        }
        currentUserId={currentUserId}
        isOwner={Boolean(selectedDiscussion) && selectedDiscussion?.author.id === currentUserId}
      />
    </div>
  );
}
