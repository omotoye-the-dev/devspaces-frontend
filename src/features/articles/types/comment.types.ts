import type { Comment } from "@/features/articles/types/article.types";

export interface CommentUser {
  id: string;
  username?: string;
  userName?: string;
  name?: string;
  avatarUrl?: string | null;
  avatar?: string | null;
}

export interface DisplayComment extends Omit<Comment, "replies" | "user"> {
  user?: CommentUser | null;
  replies?: DisplayComment[];
  repliesCount?: number;
  isRepliesOpen?: boolean;
  isLoadingReplies?: boolean;
  liked?: boolean;
  likeCount?: number;
  isLiking?: boolean;
}
