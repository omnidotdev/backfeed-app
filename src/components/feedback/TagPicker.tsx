import { useState } from "react";

import TagCombobox from "@/components/feedback/TagCombobox";
import usePostTagEditor from "@/lib/hooks/usePostTagEditor";

import type { ComponentProps } from "react";

interface Props
  extends Pick<
    ComponentProps<typeof TagCombobox>,
    "label" | "canCreate" | "triggerProps"
  > {
  /** Post rowId tags are assigned to. */
  postId: string;
  /** Project rowId the post belongs to (source of available tags). */
  projectId: string;
}

/**
 * Tag picker. A searchable, multi-select popover for assigning a post's tags.
 * Reflects each change instantly across every surface the post appears on.
 */
const TagPicker = ({ postId, projectId, ...rest }: Props) => {
  // defer loading the tag queries until the picker is first opened so a long
  // feedback list does not fire a query per card
  const [hasOpened, setHasOpened] = useState(false);

  const { projectTags, assignedTagIds, toggleTag, createAndAssignTag } =
    usePostTagEditor({
      postId,
      projectId,
      enabled: hasOpened,
    });

  return (
    <TagCombobox
      tags={projectTags}
      selectedTagIds={assignedTagIds}
      onToggle={toggleTag}
      onCreate={createAndAssignTag}
      onFirstOpen={() => setHasOpened(true)}
      {...rest}
    />
  );
};

export default TagPicker;
