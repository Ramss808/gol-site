export type MediaDoc = { url?: string | null; alt?: string | null };

export type PartDoc = {
  id: number | string;
  name: string;
  slug: string;
  updatedAt?: string;
  summary: string;
  category?: string | null;
  description?: string | null;
  image?: MediaDoc | number | string | null;
  specs?: { id?: string | null; label: string; value: string }[] | null;
};

export type MachineDoc = {
  id: number | string;
  name: string;
  count?: number | null;
  summary: string;
  image?: MediaDoc | number | string | null;
};

export type ClientDoc = {
  id: number | string;
  name: string;
  logo?: MediaDoc | number | string | null;
  order?: number | null;
  showOnHome?: boolean | null;
};
