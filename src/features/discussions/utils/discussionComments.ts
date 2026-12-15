export function sortNewestFirst<T extends { createdAt: string }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function getDiscussionShareUrl(origin: string, discussionId: string): string {
  return `${origin}/discussions#${discussionId}`;
}
