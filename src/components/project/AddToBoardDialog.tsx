import { Button } from "@omnidotdev/thornberry/button";
import {
  DialogBackdrop,
  DialogCloseTrigger,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
} from "@omnidotdev/thornberry/dialog";
import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { Textarea } from "@omnidotdev/thornberry/textarea";
import { useState } from "react";

import {
  MAX_POST_TITLE_LENGTH,
  suggestDescription,
  suggestTitle,
  toPostDescription,
} from "@/lib/feedback/signalDraft";

interface Props {
  /** What the person wrote */
  content: string;
  /** Whether the post is being created */
  isPending: boolean;
  /** Called with the post to create */
  onSubmit: (post: { title: string; description: string }) => void;
  onClose: () => void;
}

/**
 * Review feedback before it goes on the board. The text is editable, since it
 * was sent in private and may name someone.
 */
const AddToBoardDialog = ({ content, isPending, onSubmit, onClose }: Props) => {
  const [title, setTitle] = useState(() => suggestTitle(content));
  const [description, setDescription] = useState(() =>
    suggestDescription(content),
  );

  return (
    <DialogRoot
      open
      onOpenChange={({ open }) => {
        if (!open && !isPending) onClose();
      }}
    >
      <DialogPortal>
        <DialogBackdrop />

        <DialogPositioner>
          <DialogContent>
            <DialogCloseTrigger />

            <div className="flex flex-col gap-1.5">
              <DialogTitle>Add to board</DialogTitle>
              <DialogDescription>
                Everyone who can see the board can read this. Remove anything
                private first.
              </DialogDescription>
            </div>

            <form
              method="post"
              className="flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (title.trim()) {
                  onSubmit({
                    title: title.trim(),
                    description: toPostDescription(description),
                  });
                }
              }}
            >
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="post-title">Title</Label>
                <Input
                  id="post-title"
                  value={title}
                  maxLength={MAX_POST_TITLE_LENGTH}
                  onChange={(event) => setTitle(event.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="post-description">Description</Label>
                <Textarea
                  id="post-description"
                  value={description}
                  rows={6}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={isPending}
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isPending || !title.trim()}>
                  Add to board
                </Button>
              </div>
            </form>
          </DialogContent>
        </DialogPositioner>
      </DialogPortal>
    </DialogRoot>
  );
};

export default AddToBoardDialog;
