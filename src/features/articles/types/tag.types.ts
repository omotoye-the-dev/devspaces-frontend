export interface Tag {
  id?: string;
  name: string;
  slug?: string;
  usageCount?: number;
  createdAt?: string;
}

export interface TagPagination {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface TagsResponse {
  success: boolean;
  message: string;
  data: Tag[];
  pagination?: TagPagination;
}

export interface GetTagsParams {
  page?: number;
  pageNumber?: number;
  pageSize?: number;
}
