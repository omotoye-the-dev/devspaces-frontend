import type { JSX } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import { usePeoplePage } from "@/features/people/hooks/usePeoplePage";
import { PeopleHeader } from "@/features/people/components/people-page/PeopleHeader";
import { PeopleToolbar } from "@/features/people/components/people-page/PeopleToolbar";
import { PeopleSkeleton } from "@/features/people/components/people-page/PeopleSkeleton";
import { PersonCard } from "@/features/people/components/people-page/PersonCard";
import { PeopleEmptyState } from "@/features/people/components/people-page/PeopleEmptyState";

export default function PeoplePage(): JSX.Element {
  const navigate = useNavigate();
  const {
    activeFilter,
    setActiveFilter,
    view,
    setView,
    search,
    setSearch,
    isLoading,
    filteredPeople,
  } = usePeoplePage();

  return (
    <div className="min-h-screen w-full bg-background text-text">
      <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
        <PeopleHeader search={search} onSearchChange={setSearch} />

        <PeopleToolbar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          view={view}
          onViewChange={setView}
        />

        {isLoading ? (
          <PeopleSkeleton view={view} />
        ) : (
          <section
            className={cn(
              view === "grid" ? "grid gap-4 md:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-4",
            )}
          >
            {filteredPeople.map((person) => (
              <PersonCard
                key={person.id}
                person={person}
                view={view}
                onOpen={(id) => navigate(`/profile/${id}`)}
              />
            ))}
          </section>
        )}

        {!isLoading && filteredPeople.length === 0 && <PeopleEmptyState />}

        <div className="mt-6 flex justify-center">
          <Button type="button" variant="primary" size="md">
            Explore community network
          </Button>
        </div>
      </div>
    </div>
  );
}
