import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "@/shared/hooks/useToast";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { insertMarkdown as applyMarkdown } from "@/shared/lib/utils/markdown";
import { useTags } from "@/features/articles/api/tagQueries";
import { TAG_FETCH_LIMIT } from "@/features/articles/constants/article.constants";
import {
  createResource,
  previewLink,
  addResourcePart,
} from "@/features/resources/api/resources.api";
import { invalidateResources } from "@/features/resources/api/resourceQueries";
import { ResourceAccessType } from "@/features/resources/constants/resourceEnums";
import { CATEGORIES, CATEGORY_NAMES } from "@/features/resources/constants/addResource.constants";
import type {
  NewPartDraft,
  ResourceCategoryType,
  ResourceDetail,
  UploadMode,
} from "@/features/resources/types/resources.types";
import {
  getDefaultUploadMode,
  getResourceSharedMessage,
  isHttpUrl,
  isResourceFormReady,
  resolveInitialCategory,
  validateResourceForm,
} from "@/features/resources/utils/addResourceForm";

interface UseAddResourceFormOptions {
  open: boolean;
  onClose: () => void;
  onSubmitSuccess?: (resource: ResourceDetail) => void;
  initialCategory: string;
}

/** Form state, link preview and submission for the "share a resource" composer. */
export function useAddResourceForm({
  open,
  onClose,
  onSubmitSuccess,
  initialCategory,
}: UseAddResourceFormOptions) {
  const initialCatSafe = resolveInitialCategory(initialCategory);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [category, setCategory] = useState<ResourceCategoryType>(initialCatSafe);
  const [uploadMode, setUploadMode] = useState<UploadMode>(getDefaultUploadMode(initialCatSafe));
  const [title, setTitle] = useState<string>("");
  const [url, setUrl] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState<boolean>(false);
  const [description, setDescription] = useState<string>("");
  const [tags, setTags] = useState<string[]>([]);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [parts, setParts] = useState<NewPartDraft[]>([]);
  // Bumped on reset so child form sections (tag search, chapter draft) start fresh.
  const [formKey, setFormKey] = useState(0);

  const { data: tagsData } = useTags(TAG_FETCH_LIMIT, open);
  const availableTags = useMemo(() => tagsData ?? [], [tagsData]);

  const currentConfig = CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0];

  const handleCategorySelect = (newCat: ResourceCategoryType): void => {
    setCategory(newCat);
    const config = CATEGORIES.find((c) => c.id === newCat);
    if (config) {
      setUploadMode(config.defaultMode);
    }
    setCategoryDropdownOpen(false);
  };

  const handleCoverChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const selected = files[0];
      setCoverImageFile(selected);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (typeof event.target?.result === "string") {
          setCoverImage(event.target.result);
        }
      };
      reader.readAsDataURL(selected);
    }
  };

  /** Fills an empty title and description from the link's page metadata. */
  const handlePreviewFetch = async (targetUrl: string): Promise<void> => {
    const cleanUrl = targetUrl.trim();
    if (!cleanUrl || !isHttpUrl(cleanUrl)) return;

    setIsPreviewLoading(true);
    try {
      const res = await previewLink(cleanUrl);
      if (res.data) {
        if (!title.trim() && res.data.title) {
          setTitle(res.data.title);
        }
        if (!description.trim() && res.data.description) {
          setDescription(res.data.description);
        }
      }
    } catch {
      // Ignore background preview scraping errors
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const insertFormatting = (prefix: string, suffix: string = ""): void =>
    applyMarkdown(textareaRef.current, setDescription, prefix, suffix);

  const handleReset = (): void => {
    setTitle("");
    setUrl("");
    setFile(null);
    setCoverImage(null);
    setCoverImageFile(null);
    setDescription("");
    setTags([]);
    setParts([]);
    setCategoryDropdownOpen(false);
    setIsExpanded(false);
    if (coverInputRef.current) coverInputRef.current.value = "";
    if (fileInputRef.current) fileInputRef.current.value = "";
    setFormKey((k) => k + 1);
  };

  const handleRemoveCover = (): void => {
    setCoverImage(null);
    setCoverImageFile(null);
    if (coverInputRef.current) coverInputRef.current.value = "";
  };

  const handleClose = (): void => {
    handleReset();
    onClose();
  };

  const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();

    const validationError = validateResourceForm({ title, uploadMode, url, file });
    if (validationError) {
      toast.error(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      const categoryName = CATEGORY_NAMES[category] ?? "Documentation";
      const accessType =
        uploadMode === "file" ? ResourceAccessType.FileUpload : ResourceAccessType.ExternalLink;

      const response = await createResource({
        title: title.trim(),
        description: description.trim(),
        category: categoryName,
        accessType,
        tags: tags.length > 0 ? tags : [categoryName.toLowerCase()],
        externalUrl: uploadMode === "url" ? url.trim() : null,
        logoFile: coverImageFile,
        resourceFile: uploadMode === "file" ? file : null,
      });

      const createdResourceId = response.data?.id;

      if (parts.length > 0 && createdResourceId) {
        for (let i = 0; i < parts.length; i++) {
          const p = parts[i];
          try {
            await addResourcePart(createdResourceId, {
              title: p.title,
              description: p.description,
              accessType: p.accessType,
              contentUrl: p.accessType === 1 ? p.contentUrl : undefined,
              partFile: p.accessType === 0 ? p.partFile : null,
              sequenceOrder: i + 1,
            });
          } catch {
            // One failed chapter should not undo the resource that was already created.
          }
        }
      }

      onSubmitSuccess?.(response.data);
      void invalidateResources();
      toast.success(getResourceSharedMessage(parts));
      handleReset();
      onClose();
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, "Failed to post resource. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    fileInputRef,
    coverInputRef,
    textareaRef,
    category,
    currentConfig,
    uploadMode,
    setUploadMode,
    title,
    setTitle,
    url,
    setUrl,
    file,
    setFile,
    coverImage,
    isPreviewLoading,
    description,
    setDescription,
    tags,
    setTags,
    availableTags,
    parts,
    addPart: (part: NewPartDraft) => setParts((prev) => [...prev, part]),
    removePart: (partId: string) => setParts((prev) => prev.filter((p) => p.id !== partId)),
    formKey,
    categoryDropdownOpen,
    setCategoryDropdownOpen,
    isExpanded,
    toggleExpanded: () => setIsExpanded((prev) => !prev),
    isSubmitting,
    isFormValid: isResourceFormReady({ title, uploadMode, url, file }),
    handleCategorySelect,
    handleCoverChange,
    handlePreviewFetch,
    insertFormatting,
    handleRemoveCover,
    handleClose,
    handleSubmit,
  };
}
