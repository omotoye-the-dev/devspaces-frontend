import type { JSX } from "react";
import { Button } from "@/shared/ui";
import { HiOutlineArrowLeft } from "react-icons/hi2";

interface EditorHeaderProps {
  isEditing: boolean;
  statusValue: string;
  isSaving: boolean;
  isPublishing: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
}

export function EditorHeader({
  isEditing,
  statusValue,
  isSaving,
  isPublishing,
  onSaveDraft,
  onPublish,
}: EditorHeaderProps): JSX.Element {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-3.5 sm:px-6 sm:py-3.5 rounded-xl border border-border shadow-2xs">
      <div className="flex items-center gap-3">
        <Button
          href="/"
          variant="ghost"
          size="sm"
          leftIcon={<HiOutlineArrowLeft className="w-4 h-4 text-text/70" />}
          className="font-medium hover:bg-slate-100"
        >
          <span className="font-bold text-sm text-text">
            {isEditing ? "Edit Article" : "Create Article"}
          </span>
        </Button>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        {statusValue !== "draft" && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            isLoading={isSaving}
            onClick={onSaveDraft}
            className="border-primary/40 text-primary hover:bg-primary/5 font-medium"
          >
            Save Draft
          </Button>
        )}

        <div className="relative inline-flex">
          <Button
            type="button"
            variant="primary"
            size="sm"
            isLoading={statusValue === "draft" ? isSaving : isPublishing}
            onClick={statusValue === "draft" ? onSaveDraft : onPublish}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
          >
            {statusValue === "draft" ? "Save Draft" : "Publish"}
          </Button>
        </div>
      </div>
    </header>
  );
}
