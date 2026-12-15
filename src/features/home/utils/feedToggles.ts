/**
 * Like/save toggles for optimistic updates. Each one is its own inverse, so
 * applying it again after a failed request undoes the change without touching
 * anything else that changed in the meantime.
 */
export function toggleLiked<T extends { liked?: boolean; likes: number }>(item: T): T {
  return { ...item, liked: !item.liked, likes: item.liked ? item.likes - 1 : item.likes + 1 };
}

export function toggleSaved<T extends { saved?: boolean }>(item: T): T {
  return { ...item, saved: !item.saved };
}

export function toggleUpvoted<T extends { liked?: boolean; upvotes: number }>(item: T): T {
  return {
    ...item,
    liked: !item.liked,
    upvotes: item.liked ? item.upvotes - 1 : item.upvotes + 1,
  };
}

export function updateById<T extends { id: string }>(
  items: T[],
  id: string,
  update: (item: T) => T,
): T[] {
  return items.map((item) => (item.id === id ? update(item) : item));
}
