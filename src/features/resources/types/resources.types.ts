import type {
  ResourceAccessTypeValue,
  VoteAction,
} from "@/features/resources/constants/resourceEnums";
import type { JSX, ReactNode } from "react";

export type ResourceAccessTypeString = "FileUpload" | "ExternalLink";

export interface UploadImageResponseData {
  url: string;
  publicId: string;
}

export interface UploadFileResponseData {
  url: string;
  publicId: string;
  fileName: string;
  fileSizeBytes: number;
  format: string;
}

export interface ResourceTag {
  id?: string;
  name: string;
  slug?: string;
}

export interface ResourceUploader {
  userId: string;
  name: string;
  username: string;
  avatarUrl?: string | null;
}

export interface ResourcePart {
  partId: string;
  title: string;
  description?: string | null;
  accessType: ResourceAccessTypeString | number;
  contentUrl?: string | null;
  downloadUrl?: string | null;
  sequenceOrder: number;
  createdAt?: string;
}

export interface ResourceFileDetails {
  fileUrl: string;
  publicId: string;
  fileName: string;
  fileSizeBytes: number;
  format: string;
}

export interface LinkPreviewResponseData {
  targetUrl?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  siteName?: string;
  faviconUrl?: string;
}

export interface ResourceDetail {
  id: string;
  title: string;
  description: string;
  category: string;
  accessType: ResourceAccessTypeString | number;
  logoUrl?: string | null;
  externalUrl?: string | null;
  tags: ResourceTag[];
  uploader: ResourceUploader;
  partsCount: number;
  upvoteCount: number;
  downvoteCount?: number;
  downloadCount: number;
  saveCount: number;
  isSavedByMe: boolean;
  isUpvotedByMe: boolean;
  isDownvotedByMe?: boolean;
  createdAt: string;
  linkPreview?: LinkPreviewResponseData | null;
  fileDetails?: ResourceFileDetails | null;
  parts: ResourcePart[];
}

export interface ResourceListItem {
  id: string;
  title: string;
  description: string;
  category: string;
  accessType: ResourceAccessTypeString | number;
  logoUrl?: string | null;
  externalUrl?: string | null;
  tags: ResourceTag[];
  uploader: ResourceUploader;
  partsCount: number;
  upvoteCount: number;
  downvoteCount?: number;
  downloadCount: number;
  saveCount: number;
  isSavedByMe: boolean;
  isUpvotedByMe: boolean;
  isDownvotedByMe?: boolean;
  createdAt: string;
}

export interface ResourceCategoryItem {
  name: string;
  count: number;
}

export interface VoteResourceResponseData {
  resourceId?: string;
  upvoteCount?: number;
  downvoteCount?: number;
  upvotesCount?: number;
  downvotesCount?: number;
  saveCount?: number;
  isSaved?: boolean;
  isUpvoted?: boolean;
  isDownvoted?: boolean;
  isUpvotedByMe?: boolean;
  isDownvotedByMe?: boolean;
  action?: number;
}

export interface DownloadResourceResponseData {
  downloadUrl: string;
  fileName: string;
  totalDownloads: number;
}

export interface CreateResourceInput {
  title: string;
  description: string;
  category: string;
  accessType: ResourceAccessTypeValue | number;
  tags?: string[];
  externalUrl?: string | null;
  logoFile?: File | null;
  resourceFile?: File | null;
}

export interface UpdateResourceInput {
  title?: string;
  description?: string;
  category?: string;
  accessType?: ResourceAccessTypeValue | number;
  tags?: string[];
  externalUrl?: string | null;
  logoFile?: File | null;
  resourceFile?: File | null;
}

export interface ResourceQueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  uploaderId?: string;
  username?: string;
  tag?: string;
  accessType?: number;
  sortBy?: "newest" | "upvotes" | "downloads" | "saves" | string;
}

export interface AddResourcePartInput {
  title: string;
  description?: string;
  accessType: ResourceAccessTypeValue | number;
  contentUrl?: string;
  partFile?: File | null;
  sequenceOrder: number;
}

export interface UpdateResourcePartInput {
  title?: string;
  description?: string;
  accessType?: ResourceAccessTypeValue | number;
  contentUrl?: string;
  partFile?: File | null;
  sequenceOrder?: number;
}

export interface ReorderPartItem {
  partId: string;
  sequenceOrder: number;
}

export interface ResourceAuthor {
  id?: string;
  name: string;
  avatarUrl?: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  icon?: string; // Text initials (e.g. "TS") or image URL
  iconBgColor?: string; // Optional background color (defaults to blue gradient/primary)
  url?: string;
  tags: string[];
  author: ResourceAuthor;
  updatedAt: string;
  upvotesCount: number;
  downvotesCount?: number;
  isUpvoted?: boolean;
  isDownvoted?: boolean;
  isBookmarked?: boolean;
}

export interface NewPartDraft {
  id: string;
  title: string;
  description?: string;
  accessType: 0 | 1;
  contentUrl?: string;
  partFile?: File | null;
}

export type ResourceCategoryType =
  "courses" | "documentation" | "books" | "videos" | "repositories" | "tools";

export type UploadMode = "url" | "file";

export interface NewResourcePayload {
  title: string;
  category: ResourceCategoryType;
  uploadMode: UploadMode;
  url?: string;
  file?: File | null;
  coverImage?: string | null;
  description: string;
  tags: string[];
}

export interface CategoryConfig {
  id: ResourceCategoryType;
  label: string;
  icon: JSX.Element;
  defaultMode: UploadMode;
  urlPlaceholder: string;
  urlHint: string;
  fileLabel: string;
  fileAccept: string;
  fileHint: string;
}

export interface ResourceCategory {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface ResourceCounts {
  upvoteCount?: number;
  downvoteCount?: number;
  viewCount?: number;
  saveCount?: number;
  downloadCount?: number;
}

export interface VoteState {
  upvoteCount: number;
  downvoteCount: number;
  isUpvotedByMe: boolean;
  isDownvotedByMe: boolean;
}

export interface VoteTransitionResult {
  allowed: boolean;
  reason?: string;
  action?: VoteAction;
  optimisticState: VoteState;
}

export type ResourceVoteChangeHandler = (
  resourceId: string,
  isUpvoted: boolean,
  newCount: number,
  isDownvoted?: boolean,
  newDownvoteCount?: number,
) => void;
