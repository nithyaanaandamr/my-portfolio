import { useSyncExternalStore } from "react";

const subscribe = (cb) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

// "#/resume" -> "/resume"; anything else -> "/"
export function useHashRoute() {
  return useSyncExternalStore(subscribe, () => window.location.hash.replace(/^#/, "") || "/");
}
