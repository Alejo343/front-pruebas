export type Post = {
  id: number;
  title: string;
  body: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
};
