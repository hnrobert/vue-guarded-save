import { ref } from "vue";
import { useRouter, onBeforeRouteLeave } from "vue-router";
import type { Ref } from "vue";
import type { RouteLocationNormalized } from "vue-router";

/**
 * Prompts before navigating away with unsaved changes. When `isDirty` (and not
 * mid-`saving`), the route leave is cancelled, the intended destination is
 * remembered, and `confirmLeave` flips true — bind it to an
 * `<UnsavedLeaveDialog>`.
 *
 * `proceed()` re-runs navigation to the remembered destination via the router
 * (SPA navigation, no reload). The page calls it after Discard (dirty now
 * cleared) or Save-and-leave; the re-triggered guard sees a clean state and
 * lets the navigation through, so the user actually lands on the page they
 * originally clicked — instead of being left in place.
 */
export function useUnsavedLeaveGuard(
  isDirty: Ref<boolean>,
  saving: Ref<boolean>,
  options?: { enabled?: boolean },
) {
  const router = useRouter();
  const confirmLeave = ref(false);
  const pendingTo = ref<string | null>(null);

  // Conditional registration: with enabled === false no guard is installed and
  // confirmLeave simply stays false (GuardedSave's leaveGuard prop).
  if (options?.enabled !== false) {
    onBeforeRouteLeave((to: RouteLocationNormalized) => {
      if (isDirty.value && !saving.value) {
        pendingTo.value = to.fullPath;
        confirmLeave.value = true;
        return false;
      }
    });
  }

  function proceed(): void {
    const dest = pendingTo.value;
    confirmLeave.value = false;
    pendingTo.value = null;
    if (dest) void router.push(dest);
  }

  return { confirmLeave, proceed };
}
