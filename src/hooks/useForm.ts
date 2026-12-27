import { useCallback, useState } from 'react';
import type { Validator } from '@/utils/validators';

type Values = Record<string, string | boolean>;
export type FieldErrors<T> = Partial<Record<keyof T, string>>;
export type ValidationSchema<T extends Values> = { [K in keyof T]?: Validator<T[K]>[] };

function validateField<T extends Values, K extends keyof T>(schema: ValidationSchema<T>, key: K, value: T[K]) {
  for (const rule of schema[key] ?? []) {
    const error = rule(value);
    if (error) return error;
  }
  return undefined;
}

/**
 * Minimal form state with per-field validation. Errors show once a field has
 * been touched (blurred) or after a submit attempt.
 */
export function useForm<T extends Values>(initialValues: T, schema: ValidationSchema<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FieldErrors<T>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const setValue = useCallback(
    <K extends keyof T>(key: K, value: T[K]) => {
      setValues((prev) => ({ ...prev, [key]: value }));
      // Re-validate live only once the user has seen an error for this field.
      setErrors((prev) => (prev[key] ? { ...prev, [key]: validateField(schema, key, value) } : prev));
    },
    [schema],
  );

  const handleBlur = useCallback(
    (key: keyof T) => {
      setTouched((prev) => ({ ...prev, [key]: true }));
      setErrors((prev) => ({ ...prev, [key]: validateField(schema, key, values[key]) }));
    },
    [schema, values],
  );

  /** Validates every field; returns the errors found (empty when valid). */
  const validateAll = useCallback(() => {
    const next: FieldErrors<T> = {};
    (Object.keys(values) as (keyof T)[]).forEach((key) => {
      const error = validateField(schema, key, values[key]);
      if (error) next[key] = error;
    });
    setErrors(next);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])) as Partial<Record<keyof T, boolean>>);
    return next;
  }, [schema, values]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const visibleError = (key: keyof T) => (touched[key] ? errors[key] : undefined);

  return { values, setValue, handleBlur, validateAll, reset, error: visibleError };
}
