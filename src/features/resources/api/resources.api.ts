import { apiClient } from "@/shared/lib/api/client";
import { ENDPOINTS } from "@/shared/lib/api/endpoints";
import type {
  ResourceDetail,
  ResourceListItem,
  ResourceCategoryItem,
  UploadImageResponseData,
  UploadFileResponseData,
  CreateResourceInput,
  UpdateResourceInput,
  ResourceQueryParams,
  AddResourcePartInput,
  UpdateResourcePartInput,
  ReorderPartItem,
  VoteResourceResponseData,
  DownloadResourceResponseData,
  LinkPreviewResponseData,
  ResourcePart,
} from "@/features/resources/types/resources.types";
import type { VoteAction } from "@/features/resources/constants/resourceEnums";
import type { ApiResponse, PaginatedResponse } from "@/shared/types/api.types";

export async function uploadResourceImage(
  file: File,
): Promise<ApiResponse<UploadImageResponseData>> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await apiClient.post<ApiResponse<UploadImageResponseData>>(
    ENDPOINTS.RESOURCES.UPLOAD_IMAGE,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
}

export async function uploadResourceFile(file: File): Promise<ApiResponse<UploadFileResponseData>> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await apiClient.post<ApiResponse<UploadFileResponseData>>(
    ENDPOINTS.RESOURCES.UPLOAD_FILE,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
}

export async function createResource(
  payload: CreateResourceInput,
): Promise<ApiResponse<ResourceDetail>> {
  const formData = new FormData();
  formData.append("Title", payload.title);
  formData.append("Description", payload.description);
  formData.append("Category", payload.category);
  formData.append("AccessType", String(payload.accessType));

  if (payload.externalUrl) {
    formData.append("ExternalUrl", payload.externalUrl);
  }

  if (payload.logoFile) {
    formData.append("LogoFile", payload.logoFile);
  }

  if (payload.resourceFile) {
    formData.append("ResourceFile", payload.resourceFile);
  }

  if (payload.tags && payload.tags.length > 0) {
    payload.tags.forEach((tag, index) => {
      formData.append(`Tags[${index}]`, tag);
    });
  }

  const response = await apiClient.post<ApiResponse<ResourceDetail>>(
    ENDPOINTS.RESOURCES.BASE,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
}

export async function getResources(
  params?: ResourceQueryParams,
): Promise<PaginatedResponse<ResourceListItem>> {
  const response = await apiClient.get<PaginatedResponse<ResourceListItem>>(
    ENDPOINTS.RESOURCES.BASE,
    {
      params,
    },
  );

  return response.data;
}

export async function getSavedResources(
  params?: ResourceQueryParams,
): Promise<PaginatedResponse<ResourceListItem>> {
  const response = await apiClient.get<PaginatedResponse<ResourceListItem>>(
    ENDPOINTS.RESOURCES.SAVED,
    {
      params,
    },
  );

  return response.data;
}

export async function getResourceHistory(
  params?: ResourceQueryParams,
): Promise<PaginatedResponse<ResourceListItem>> {
  const response = await apiClient.get<PaginatedResponse<ResourceListItem>>(
    ENDPOINTS.RESOURCES.HISTORY,
    {
      params,
    },
  );

  return response.data;
}

export async function getResourceById(id: string): Promise<ApiResponse<ResourceDetail>> {
  const response = await apiClient.get<ApiResponse<ResourceDetail>>(ENDPOINTS.RESOURCES.DETAIL(id));

  return response.data;
}

export async function getResourceCategories(): Promise<ApiResponse<ResourceCategoryItem[]>> {
  const response = await apiClient.get<ApiResponse<ResourceCategoryItem[]>>(
    ENDPOINTS.RESOURCES.CATEGORIES,
  );

  return response.data;
}

// In-memory cache for scraped link previews to prevent rate-limiting (429) and duplicate fetches
const linkPreviewCache = new Map<string, ApiResponse<LinkPreviewResponseData>>();

export async function previewLink(url: string): Promise<ApiResponse<LinkPreviewResponseData>> {
  const normalized = url.trim();
  const cached = linkPreviewCache.get(normalized);
  if (cached) {
    return cached;
  }

  const response = await apiClient.post<ApiResponse<LinkPreviewResponseData>>(
    ENDPOINTS.RESOURCES.PREVIEW_LINK,
    { url: normalized },
  );

  linkPreviewCache.set(normalized, response.data);
  return response.data;
}

export async function updateResource(
  id: string,
  payload: UpdateResourceInput,
): Promise<ApiResponse<ResourceDetail>> {
  const formData = new FormData();
  if (payload.title !== undefined) {
    formData.append("Title", payload.title);
  }
  if (payload.description !== undefined) {
    formData.append("Description", payload.description);
  }
  if (payload.category !== undefined) {
    formData.append("Category", payload.category);
  }
  if (payload.accessType !== undefined) {
    formData.append("AccessType", String(payload.accessType));
  }
  if (payload.externalUrl !== undefined) {
    formData.append("ExternalUrl", payload.externalUrl || "");
  }
  if (payload.logoFile) {
    formData.append("LogoFile", payload.logoFile);
  }
  if (payload.resourceFile) {
    formData.append("ResourceFile", payload.resourceFile);
  }
  if (payload.tags && payload.tags.length > 0) {
    payload.tags.forEach((tag, index) => {
      formData.append(`Tags[${index}]`, tag);
    });
  }

  const response = await apiClient.put<ApiResponse<ResourceDetail>>(
    ENDPOINTS.RESOURCES.DETAIL(id),
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
}

export async function deleteResource(id: string): Promise<ApiResponse<unknown>> {
  const response = await apiClient.delete<ApiResponse<unknown>>(ENDPOINTS.RESOURCES.DETAIL(id));

  return response.data;
}

/**
 * Casts or toggles a vote for a resource.
 * Only a single POST /api/resources/{id}/vote endpoint exists.
 * - action 0 = Upvote
 * - action 1 = Downvote
 * - Sending the action integer again resets/removes the vote.
 */
export async function voteResource(
  id: string,
  action: VoteAction,
): Promise<ApiResponse<VoteResourceResponseData>> {
  const response = await apiClient.post<ApiResponse<VoteResourceResponseData>>(
    ENDPOINTS.RESOURCES.VOTE(id, action),
    { action },
  );

  return response.data;
}

export async function saveResource(id: string, saved: boolean): Promise<ApiResponse<unknown>> {
  const response = await apiClient.post<ApiResponse<unknown>>(ENDPOINTS.RESOURCES.SAVE(id, saved));

  return response.data;
}

export async function downloadResource(
  id: string,
  partId?: string,
): Promise<ApiResponse<DownloadResourceResponseData>> {
  const response = await apiClient.post<ApiResponse<DownloadResourceResponseData>>(
    ENDPOINTS.RESOURCES.DOWNLOAD(id, partId),
  );

  return response.data;
}

export async function addResourcePart(
  resourceId: string,
  payload: AddResourcePartInput,
): Promise<ApiResponse<ResourcePart>> {
  const formData = new FormData();
  formData.append("Title", payload.title);
  formData.append("AccessType", String(payload.accessType));
  formData.append("SequenceOrder", String(payload.sequenceOrder));

  if (payload.description) {
    formData.append("Description", payload.description);
  }

  if (payload.contentUrl) {
    formData.append("ContentUrl", payload.contentUrl);
  }

  if (payload.partFile) {
    formData.append("PartFile", payload.partFile);
  }

  const response = await apiClient.post<ApiResponse<ResourcePart>>(
    ENDPOINTS.RESOURCES.PARTS(resourceId),
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
}

export async function updateResourcePart(
  resourceId: string,
  partId: string,
  payload: UpdateResourcePartInput,
): Promise<ApiResponse<ResourcePart>> {
  const formData = new FormData();
  if (payload.title !== undefined) {
    formData.append("Title", payload.title);
  }
  if (payload.description !== undefined) {
    formData.append("Description", payload.description);
  }
  if (payload.accessType !== undefined) {
    formData.append("AccessType", String(payload.accessType));
  }
  if (payload.sequenceOrder !== undefined) {
    formData.append("SequenceOrder", String(payload.sequenceOrder));
  }
  if (payload.contentUrl !== undefined) {
    formData.append("ContentUrl", payload.contentUrl);
  }
  if (payload.partFile) {
    formData.append("PartFile", payload.partFile);
  }

  const response = await apiClient.put<ApiResponse<ResourcePart>>(
    ENDPOINTS.RESOURCES.PART_DETAIL(resourceId, partId),
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
}

export async function deleteResourcePart(
  resourceId: string,
  partId: string,
): Promise<ApiResponse<unknown>> {
  const response = await apiClient.delete<ApiResponse<unknown>>(
    ENDPOINTS.RESOURCES.PART_DETAIL(resourceId, partId),
  );

  return response.data;
}

export async function reorderResourceParts(
  resourceId: string,
  parts: ReorderPartItem[],
): Promise<ApiResponse<unknown>> {
  const response = await apiClient.put<ApiResponse<unknown>>(
    ENDPOINTS.RESOURCES.REORDER_PARTS(resourceId),
    { parts },
  );

  return response.data;
}
