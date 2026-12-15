import { apiClient } from "@/shared/lib/api/client";
import type { PeopleApiUser } from "@/features/people/types/people.types";
import { PEOPLE_ENDPOINTS } from "@/features/people/constants/people.constants";
import { extractPeopleUsers, isHiddenPerson } from "@/features/people/utils/peopleMappers";

/**
 * The people list has lived at several endpoints; use the first one that returns anyone.
 * Returns an empty list when none of them do.
 */
export async function getPeople(): Promise<PeopleApiUser[]> {
  for (const endpoint of PEOPLE_ENDPOINTS) {
    try {
      const response = await apiClient.get<unknown>(endpoint);
      const users = extractPeopleUsers(response.data).filter((person) => !isHiddenPerson(person));
      if (users.length > 0) return users;
    } catch {
      // Try the next known endpoint.
    }
  }
  return [];
}
