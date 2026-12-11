import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/hooks/useToast";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { insertMarkdown as applyMarkdown } from "@/shared/lib/utils/markdown";
import { articleSchema, type ArticleFormData } from "@/features/articles/schemas/articleSchema";
import {
  buildPublishChecklist,
  countWords,
  getReadingTimeMinutes,
  slugify,
  validateCoverImage,
} from "@/features/articles/utils/articleEditor";

interface UseArticleEditorOptions {
  initialData?: Partial<ArticleFormData>;
  onSaveDraft?: (data: ArticleFormData, coverImageFile?: File | null) => Promise<void>;
  onPublish?: (data: ArticleFormData, coverImageFile?: File | null) => Promise<void>;
}

function revokeIfBlob(url: string): void {
  if (url && url.startsWith("blob:")) URL.revokeObjectURL(url);
}

/** Form state, cover image, derived stats and save/publish for the article editor. */
export function useArticleEditor({ initialData, onSaveDraft, onPublish }: UseArticleEditorOptions) {
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string>(initialData?.coverImage ?? "");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    return () => revokeIfBlob(coverImagePreview);
  }, [coverImagePreview]);

  const [prevInitialCover, setPrevInitialCover] = useState(initialData?.coverImage);
  if (initialData?.coverImage !== prevInitialCover) {
    setPrevInitialCover(initialData?.coverImage);
    if (!coverImageFile) {
      setCoverImagePreview(initialData?.coverImage ?? "");
    }
  }

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<ArticleFormData>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      slug: initialData?.slug ?? "",
      excerpt: initialData?.excerpt ?? "",
      content: initialData?.content ?? "",
      coverImage: initialData?.coverImage ?? "",
      coverImageAlt: initialData?.coverImageAlt ?? "",
      tagNames: initialData?.tagNames ?? [],
      status: initialData?.status ?? "draft",
      visibility: initialData?.visibility ?? "public",
      series: initialData?.series ?? "",
      readingTime: initialData?.readingTime ?? 0,
    },
  });

  const titleValue = useWatch({ control, name: "title" }) || "";
  const contentValue = useWatch({ control, name: "content" }) || "";
  const coverImageValue = useWatch({ control, name: "coverImage" }) || "";
  const watchedTagNames = useWatch({ control, name: "tagNames" });
  const tagNamesValue = useMemo(() => watchedTagNames || [], [watchedTagNames]);
  const visibilityValue = useWatch({ control, name: "visibility" }) || "public";
  const excerptValue = useWatch({ control, name: "excerpt" }) || "";
  const statusValue = useWatch({ control, name: "status" }) || "draft";

  // Auto-slugify title if slug is not manually altered
  useEffect(() => {
    if (!initialData?.slug && titleValue) {
      setValue("slug", slugify(titleValue), { shouldValidate: true });
    }
  }, [titleValue, setValue, initialData]);

  const characterCount = contentValue.length;
  const wordCount = countWords(contentValue);
  const computedReadingTime = getReadingTimeMinutes(wordCount);

  useEffect(() => {
    setValue("readingTime", computedReadingTime, { shouldValidate: false });
  }, [computedReadingTime, setValue]);

  const checklist = buildPublishChecklist({
    title: titleValue,
    tagCount: tagNamesValue.length,
    coverImage: coverImageValue,
    characterCount,
  });

  const insertMarkdown = (before: string, after: string = ""): void =>
    applyMarkdown(
      textareaRef.current,
      (value) => setValue("content", value, { shouldValidate: true }),
      before,
      after,
    );

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;

    const error = validateCoverImage(file);
    if (error) {
      toast.error(error);
      return;
    }

    revokeIfBlob(coverImagePreview);
    setCoverImageFile(file);
    setCoverImagePreview(URL.createObjectURL(file));
    setValue("coverImage", file.name, { shouldValidate: true });
    e.target.value = "";
  };

  const handleRemoveCoverImage = (): void => {
    revokeIfBlob(coverImagePreview);
    setCoverImageFile(null);
    setCoverImagePreview("");
    setValue("coverImage", "", { shouldValidate: true });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const saveDraft = async (data: ArticleFormData): Promise<void> => {
    setIsSaving(true);
    try {
      if (onSaveDraft) {
        await onSaveDraft({ ...data, status: "draft" }, coverImageFile);
      }
    } catch (err: unknown) {
      toast.error(getApiErrorMessage(err, "Failed to save draft"));
    } finally {
      setIsSaving(false);
    }
  };

  const publish = async (data: ArticleFormData): Promise<void> => {
    if (data.status === "draft") {
      await saveDraft(data);
      return;
    }
    setIsPublishing(true);
    try {
      if (onPublish) {
        await onPublish(data, coverImageFile);
      }
    } catch (err: unknown) {
      toast.error(getApiErrorMessage(err, "Failed to publish article"));
    } finally {
      setIsPublishing(false);
    }
  };

  return {
    register,
    errors,
    setValue,
    fileInputRef,
    textareaRef,
    isSaving,
    isPublishing,
    isFullscreen,
    toggleFullscreen: () => setIsFullscreen((prev) => !prev),
    coverImageFile,
    coverImagePreview,
    titleValue,
    contentValue,
    tagNamesValue,
    visibilityValue,
    excerptValue,
    statusValue,
    characterCount,
    wordCount,
    computedReadingTime,
    checklist,
    insertMarkdown,
    handleFileChange,
    handleRemoveCoverImage,
    onSaveDraft: handleSubmit(saveDraft),
    onPublish: handleSubmit(publish),
  };
}
