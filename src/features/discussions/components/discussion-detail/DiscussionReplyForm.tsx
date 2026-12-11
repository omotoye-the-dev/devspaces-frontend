import { useState, type FormEvent, type JSX } from "react";
import { Button, Textarea } from "@/shared/ui";
import { toast } from "@/shared/hooks/useToast";

interface DiscussionReplyFormProps {
  onSubmit: (content: string) => void;
}

export function DiscussionReplyForm({ onSubmit }: DiscussionReplyFormProps): JSX.Element {
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) {
      toast.error("Please enter a comment before posting");
      return;
    }

    setIsSubmitting(true);
    try {
      onSubmit(trimmed);
      setCommentText("");
      toast.success("Comment posted successfully");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5">
      <Textarea
        placeholder="What are your thoughts on this question? Share an answer or ask for clarification..."
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
        rows={3}
      />
      <div className="flex justify-end">
        <Button
          type="submit"
          variant="primary"
          size="sm"
          disabled={!commentText.trim() || isSubmitting}
          isLoading={isSubmitting}
        >
          Post Reply
        </Button>
      </div>
    </form>
  );
}
