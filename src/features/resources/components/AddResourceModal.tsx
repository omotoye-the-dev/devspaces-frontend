import type { JSX } from "react";
import { Modal } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import type { ResourceDetail } from "@/features/resources/types/resources.types";
import { useAddResourceForm } from "@/features/resources/hooks/useAddResourceForm";
import { AddResourceHeader } from "./add-resource/AddResourceHeader";
import { CoverImagePicker } from "./add-resource/CoverImagePicker";
import { UploadSourceSection } from "./add-resource/UploadSourceSection";
import { ChaptersBuilder } from "./add-resource/ChaptersBuilder";
import { ResourceTagInput } from "./add-resource/ResourceTagInput";
import { ComposerFooter } from "./add-resource/ComposerFooter";
export type { NewPartDraft } from "@/features/resources/types/resources.types";
export type { NewResourcePayload } from "@/features/resources/types/resources.types";
export type { ResourceCategoryType } from "@/features/resources/types/resources.types";
export type { UploadMode } from "@/features/resources/types/resources.types";

export interface AddResourceModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitSuccess?: (resource: ResourceDetail) => void;
  initialCategory?: string;
}

export function AddResourceModal({
  open,
  onClose,
  onSubmitSuccess,
  initialCategory = "documentation",
}: AddResourceModalProps): JSX.Element | null {
  const {
    isExpanded,
    currentConfig,
    fileInputRef,
    coverInputRef,
    textareaRef,
    category,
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
    addPart,
    removePart,
    formKey,
    categoryDropdownOpen,
    setCategoryDropdownOpen,
    toggleExpanded,
    isSubmitting,
    isFormValid,
    handleCategorySelect,
    handleCoverChange,
    handlePreviewFetch,
    insertFormatting,
    handleRemoveCover,
    handleClose,
    handleSubmit,
  } = useAddResourceForm({ open, onClose, onSubmitSuccess, initialCategory });

  return (
    <Modal
      open={open}
      onClose={handleClose}
      size={isExpanded ? "full" : "xl"}
      showCloseButton={false}
      className={cn(
        "p-0 overflow-hidden bg-white shadow-2xl transition-all duration-200",
        isExpanded
          ? "w-screen h-screen max-w-none max-h-none rounded-none border-0"
          : "rounded-2xl border border-border",
      )}
    >
      <form onSubmit={handleSubmit} className="flex flex-col h-full w-full">
        <AddResourceHeader
          category={category}
          currentConfig={currentConfig}
          categoryDropdownOpen={categoryDropdownOpen}
          onCategoryDropdownOpenChange={setCategoryDropdownOpen}
          onCategorySelect={handleCategorySelect}
          isExpanded={isExpanded}
          onToggleExpanded={toggleExpanded}
          onRequestClose={handleClose}
        />

        <div
          className={cn(
            "flex-1 overflow-y-auto px-3.5 sm:px-6 py-3 sm:py-4 space-y-3 slim-scrollbar",
            isExpanded && "max-w-4xl mx-auto w-full px-4 sm:px-8 py-5 sm:py-8 space-y-5",
          )}
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title..."
            className="w-full text-xl sm:text-2xl md:text-3xl font-extrabold text-text bg-transparent border-none outline-none tracking-tight focus:ring-0"
            autoFocus
          />

          <CoverImagePicker
            coverInputRef={coverInputRef}
            coverImage={coverImage}
            handleCoverChange={handleCoverChange}
            onRemove={handleRemoveCover}
          />

          <UploadSourceSection
            uploadMode={uploadMode}
            onUploadModeChange={setUploadMode}
            currentConfig={currentConfig}
            url={url}
            onUrlChange={setUrl}
            onUrlBlur={() => void handlePreviewFetch(url)}
            isPreviewLoading={isPreviewLoading}
            fileInputRef={fileInputRef}
            file={file}
            onFileChange={setFile}
          />

          <ChaptersBuilder
            key={`chapters-${formKey}`}
            parts={parts}
            onAddPart={addPart}
            onRemovePart={removePart}
          />

          <ResourceTagInput
            key={`tags-${formKey}`}
            tags={tags}
            onChange={setTags}
            availableTags={availableTags}
          />

          <textarea
            ref={textareaRef}
            rows={isExpanded ? 10 : 4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Share your thoughts, overview, or what makes this resource great..."
            className="w-full text-sm placeholder:text-text/30 bg-transparent border-none outline-none resize-none leading-relaxed focus:ring-0 pt-2"
          />
        </div>

        <ComposerFooter
          isExpanded={isExpanded}
          category={category}
          currentConfig={currentConfig}
          coverInputRef={coverInputRef}
          uploadMode={uploadMode}
          onUploadModeChange={setUploadMode}
          insertFormatting={insertFormatting}
          onCancel={handleClose}
          isSubmitting={isSubmitting}
          isFormValid={isFormValid}
        />
      </form>
    </Modal>
  );
}
