import type { JSX } from "react";
import type { ArticleFormData } from "@/features/articles/schemas/articleSchema";
import { useArticleEditor } from "@/features/articles/hooks/useArticleEditor";
import { EditorHeader } from "./article-editor/EditorHeader";
import { CoverImageCard } from "./article-editor/CoverImageCard";
import { TagInput } from "./article-editor/TagInput";
import { MarkdownToolbar } from "./article-editor/MarkdownToolbar";
import { EditorStatusBar } from "./article-editor/EditorStatusBar";
import { PublishChecklist } from "./article-editor/PublishChecklist";
import { ArticlePreview } from "./article-editor/ArticlePreview";
import { PublicationSidebar } from "./article-editor/PublicationSidebar";

export interface ArticleEditorProps {
  initialData?: Partial<ArticleFormData>;
  isEditing?: boolean;
  onSaveDraft?: (data: ArticleFormData, coverImageFile?: File | null) => Promise<void>;
  onPublish?: (data: ArticleFormData, coverImageFile?: File | null) => Promise<void>;
}

export function ArticleEditor({
  initialData,
  isEditing = false,
  onSaveDraft,
  onPublish,
}: ArticleEditorProps): JSX.Element {
  const {
    register,
    errors,
    setValue,
    fileInputRef,
    textareaRef,
    isSaving,
    isPublishing,
    isFullscreen,
    toggleFullscreen,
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
    onSaveDraft: saveDraft,
    onPublish: publish,
  } = useArticleEditor({ initialData, onSaveDraft, onPublish });

  const { ref: registerContentRef, ...contentRegisterRest } = register("content");

  return (
    <div
      className={`w-full font-inter bg-background text-text min-h-screen ${isFullscreen ? "fixed inset-0 z-50 overflow-y-auto bg-white p-6" : "p-4 sm:p-6"}`}
    >
      <div className="max-w-360 mx-auto space-y-5">
        <EditorHeader
          isEditing={isEditing}
          statusValue={statusValue}
          isSaving={isSaving}
          isPublishing={isPublishing}
          onSaveDraft={saveDraft}
          onPublish={publish}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-4">
            <CoverImageCard
              fileInputRef={fileInputRef}
              coverImagePreview={coverImagePreview}
              coverImageFile={coverImageFile}
              handleFileChange={handleFileChange}
              handleRemoveCoverImage={handleRemoveCoverImage}
            />

            <div className="bg-white border border-border rounded-xl p-4 shadow-2xs space-y-3">
              <div>
                <input
                  type="text"
                  placeholder="Enter your article title..."
                  {...register("title")}
                  className="w-full text-xl sm:text-2xl font-bold text-text border-none outline-none focus:ring-0 bg-transparent py-1"
                />
                {errors.title && (
                  <p className="text-xs text-red-500 font-medium mt-1">{errors.title.message}</p>
                )}
              </div>

              <div className="h-px bg-border/60" />

              <TagInput
                tags={tagNamesValue}
                onChange={(tags) => setValue("tagNames", tags, { shouldValidate: true })}
              />
            </div>

            <div className="bg-white border border-border rounded-xl shadow-2xs overflow-hidden flex flex-col">
              <MarkdownToolbar insertMarkdown={insertMarkdown} />

              <div className="p-4 flex-1 min-h-90">
                <textarea
                  {...contentRegisterRest}
                  ref={(e) => {
                    registerContentRef(e);
                    textareaRef.current = e;
                  }}
                  rows={14}
                  placeholder="Start writing your story..."
                  className="w-full h-full p-1 bg-transparent text-text font-inter text-sm leading-relaxed outline-none border-none focus:ring-0 resize-y min-h-80"
                />
                {errors.content && (
                  <p className="text-xs text-red-500 font-medium mt-1">{errors.content.message}</p>
                )}
              </div>

              <EditorStatusBar
                wordCount={wordCount}
                characterCount={characterCount}
                computedReadingTime={computedReadingTime}
                isFullscreen={isFullscreen}
                onToggleFullscreen={toggleFullscreen}
              />
            </div>

            <PublishChecklist checklist={checklist} />
          </div>

          <ArticlePreview
            titleValue={titleValue}
            tagNamesValue={tagNamesValue}
            contentValue={contentValue}
            computedReadingTime={computedReadingTime}
            wordCount={wordCount}
          />

          <PublicationSidebar
            register={register}
            visibilityValue={visibilityValue}
            onVisibilityChange={(visibility) => setValue("visibility", visibility)}
            excerptValue={excerptValue}
          />
        </div>
      </div>
    </div>
  );
}

export default ArticleEditor;
