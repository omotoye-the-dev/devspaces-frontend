export interface PasswordRequirement {
  id: string;
  label: string;
  test: (value: string) => boolean;
}
