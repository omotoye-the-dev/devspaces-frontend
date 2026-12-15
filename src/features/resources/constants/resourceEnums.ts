/**
 * Resource Access Type
 * 0 or "FileUpload" - Resource is an uploaded file attachment
 * 1 or "ExternalLink" - Resource is an external webpage/URL
 */
export const ResourceAccessType = {
  FileUpload: 0,
  ExternalLink: 1,
} as const;

export type ResourceAccessTypeValue = (typeof ResourceAccessType)[keyof typeof ResourceAccessType];

/**
 * Vote action integer parameter:
 * 0 = Upvote
 * 1 = Downvote
 */
export const VoteAction = {
  Upvote: 0,
  Downvote: 1,
} as const;

export type VoteAction = (typeof VoteAction)[keyof typeof VoteAction];
