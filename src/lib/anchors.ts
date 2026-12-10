export const ANCHORS = {
  top: "top",
  choice: "choice",
  // The header shows section links once this block scrolls out of view
  choicePills: "choice-pills",
  techniques: "priemy",
  mistakes: "oshibki",
  checklist: "check",
} as const;

export const href = (id: string) => `#${id}`;
