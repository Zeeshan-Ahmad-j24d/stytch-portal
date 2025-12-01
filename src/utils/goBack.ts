import type { NavigateFunction, Location } from "react-router-dom";

// Navigate back preserving state when possible.
export function goBackWithState(
  navigate: NavigateFunction,
  location: Location,
  fallback = "/dashboard"
) {
  try {
    const hist = window.history as unknown as
      | { state?: { idx?: number } }
      | undefined;
    const histState = (hist && hist.state) || null;
    const idx = typeof histState?.idx === "number" ? histState!.idx : undefined;

    if (typeof idx === "number" && idx > 0) {
      navigate(-1);
      return;
    }
  } catch (err: unknown) {
    void err; // reference to avoid unused-var lint
    // ignore and try other fallbacks
  }

  // If location.state contains a `from` entry, navigate back there with its state
  const from = (
    location?.state as
      | { from?: { pathname?: string; state?: unknown } }
      | undefined
  )?.from;
  if (from && from.pathname) {
    navigate(from.pathname, { state: from.state ?? {} });
    return;
  }

  // Support a generic `returnTo` / `returnState` pattern
  const locState = location?.state as
    | { returnTo?: string; returnState?: unknown }
    | undefined;
  if (locState?.returnTo) {
    navigate(locState.returnTo, { state: locState.returnState ?? {} });
    return;
  }

  // Last-resort: navigate to provided fallback and pass along current state
  navigate(fallback, { state: location?.state ?? {} });
}

export default goBackWithState;
