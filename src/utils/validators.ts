/** A validator returns an error message, or `undefined` when the value is valid. */
export type Validator<T> = (value: T) => string | undefined;

export const required =
  (message = 'This field is required.'): Validator<string> =>
  (v) =>
    v.trim() ? undefined : message;

export const minLength =
  (min: number, message?: string): Validator<string> =>
  (v) =>
    !v.trim() || v.trim().length >= min ? undefined : (message ?? `Please enter at least ${min} characters.`);

export const maxLength =
  (max: number, message?: string): Validator<string> =>
  (v) =>
    v.length <= max ? undefined : (message ?? `Please keep this under ${max} characters.`);

export const email =
  (message = 'Please enter a valid email address.'): Validator<string> =>
  (v) =>
    !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? undefined : message;

/** Accepts 10–15 digits with optional +, spaces, dashes and brackets. */
export const phone =
  (message = 'Please enter a valid phone number.'): Validator<string> =>
  (v) => {
    if (!v.trim()) return undefined;
    const digits = v.replace(/\D/g, '');
    return /^[+\d\s()-]+$/.test(v) && digits.length >= 10 && digits.length <= 15 ? undefined : message;
  };

export const isTrue =
  (message: string): Validator<boolean> =>
  (v) =>
    v ? undefined : message;
