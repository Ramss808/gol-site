export type Suggestion = {
  type: "service" | "category" | "part" | "machine" | "article";
  label: string;
  href: string;
};
