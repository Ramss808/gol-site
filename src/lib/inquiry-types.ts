export type FieldName = "name" | "phone" | "email" | "message" | "drawing";

export type FormState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<FieldName, string>>;
};
