import { type JSX } from "react";
import { Button, Tag, EmptyState } from "@/shared/ui";
import { SearchIcon } from "@/assets/icons/SearchIcon";

export function EmptyStateSection(): JSX.Element {
  return (
    <>
      <section
        id="emptystate"
        className="bg-white rounded-lg border border-border p-6 shadow-xs space-y-6"
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 className="text-base font-bold text-text">12. EmptyState</h2>
            <p className="text-xs text-text/60">
              Zero-data views with illustrations, titles, descriptions, and CTA action buttons.
            </p>
          </div>
          <Tag variant="primary">EmptyState.tsx</Tag>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-border p-2">
            <EmptyState
              size="sm"
              bordered
              title="No Articles Published Yet"
              description="Share your technical knowledge and tutorials with the community."
              action={
                <Button size="sm" variant="primary">
                  Write First Article
                </Button>
              }
            />
          </div>

          <div className="bg-white rounded-lg border border-border p-2">
            <EmptyState
              size="sm"
              bordered
              icon={<SearchIcon className="w-5 h-5 text-text/40" />}
              title="No Search Results Found"
              description="Try checking for typos or searching for a broader technical topic."
              action={
                <Button size="sm" variant="secondary">
                  Clear Search Filters
                </Button>
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}
