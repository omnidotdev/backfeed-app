import { Button } from "@omnidotdev/thornberry/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { LuX } from "react-icons/lu";

import TagBadge from "@/components/feedback/TagBadge";
import TagCombobox from "@/components/feedback/TagCombobox";
import {
  createTag,
  pickTagColor,
  projectTagsOptions,
  projectTagsQueryKey,
} from "@/lib/options/tags";
import toaster from "@/lib/util/toaster";

interface Props {
  /** Project rowId (source of available tags). */
  projectId: string;
  /** rowIds of the tags chosen so far. */
  value: string[];
  /** Called with the next list of chosen tag rowIds. */
  onValueChange: (tagIds: string[]) => void;
  /** When true, admins can create a new tag inline from the picker. */
  canCreate?: boolean;
  /** Disable picking. */
  disabled?: boolean;
}

/**
 * Tags for a post that does not exist yet. Holds the selection locally so it
 * can be assigned once the post is created.
 */
const DraftPostTags = ({
  projectId,
  value,
  onValueChange,
  canCreate = false,
  disabled = false,
}: Props) => {
  const queryClient = useQueryClient();

  // defer the tag query until the picker is first opened
  const [hasOpened, setHasOpened] = useState(false);

  const { data: projectTags = [] } = useQuery({
    ...projectTagsOptions(projectId),
    enabled: (hasOpened || value.length > 0) && Boolean(projectId),
  });

  const toggle = (tagId: string) =>
    onValueChange(
      value.includes(tagId)
        ? value.filter((id) => id !== tagId)
        : [...value, tagId],
    );

  const { mutate: createAndSelect } = useMutation({
    mutationFn: (name: string) =>
      createTag({ projectId, name, color: pickTagColor(name) }),
    onSuccess: ({ createTag: { tag } }) => {
      queryClient.setQueryData(
        projectTagsQueryKey(projectId),
        (old: { tags?: { nodes: unknown[] } } | undefined) =>
          old?.tags
            ? { ...old, tags: { ...old.tags, nodes: [...old.tags.nodes, tag] } }
            : old,
      );
      onValueChange([...value, tag.rowId]);
    },
    onError: () => toaster.error({ title: "Could not create tag" }),
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: projectTagsQueryKey(projectId),
      }),
  });

  const selectedTags = projectTags.filter((tag) => value.includes(tag.rowId));

  return (
    <div className="flex flex-wrap items-center gap-2">
      {selectedTags.map((tag) => (
        <span key={tag.rowId} className="inline-flex items-center">
          <TagBadge name={tag.name} color={tag.color} />

          <Button
            size="icon"
            variant="ghost"
            className="size-5"
            aria-label={`Remove ${tag.name}`}
            disabled={disabled}
            onClick={() => toggle(tag.rowId)}
          >
            <LuX className="size-3" />
          </Button>
        </span>
      ))}

      <TagCombobox
        tags={projectTags}
        selectedTagIds={value}
        onToggle={toggle}
        onCreate={createAndSelect}
        onFirstOpen={() => setHasOpened(true)}
        canCreate={canCreate}
        triggerProps={{ disabled }}
      />
    </div>
  );
};

export default DraftPostTags;
