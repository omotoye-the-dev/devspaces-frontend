import { useEffect, useMemo, useState } from "react";
import type { PeopleApiUser, PeopleFilter, PeopleView } from "@/features/people/types/people.types";
import { getPeople } from "@/features/people/api/peopleApi";
import { filterPeople, toPeopleProfile } from "@/features/people/utils/peopleMappers";

export function usePeoplePage() {
  const [people, setPeople] = useState<PeopleApiUser[]>([]);
  const [activeFilter, setActiveFilter] = useState<PeopleFilter>("all");
  const [view, setView] = useState<PeopleView>("grid");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [now] = useState(() => Date.now());

  useEffect(() => {
    let isMounted = true;

    getPeople()
      .then((users) => {
        if (isMounted) setPeople(users);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const profiles = useMemo(() => people.map(toPeopleProfile), [people]);

  const filteredPeople = useMemo(
    () => filterPeople(profiles, activeFilter, search, now),
    [activeFilter, profiles, search, now],
  );

  return {
    activeFilter,
    setActiveFilter,
    view,
    setView,
    search,
    setSearch,
    isLoading,
    filteredPeople,
  };
}
