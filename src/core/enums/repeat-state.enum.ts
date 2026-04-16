export const RepeatStateEnum = {
  OFF: "off",
  TRACK: "track",
  CONTEXT: "context",
} as const;

export type RepeatStateEnum = (typeof RepeatStateEnum)[keyof typeof RepeatStateEnum];
