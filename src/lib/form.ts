import { startTransition, type FormEvent } from "react";

/**
 * Submits a form to a server action without React 19's automatic form reset,
 * so people keep what they typed when the server returns validation errors.
 */
export function keepValuesOnSubmit(action: (data: FormData) => void) {
  return (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  };
}
