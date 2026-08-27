<script setup lang="ts">
import { ref, computed } from "vue";
import SaveBar from "./SaveBar.vue";
import UnsavedLeaveDialog from "./UnsavedLeaveDialog.vue";
import { useUnsavedLeaveGuard } from "./useUnsavedLeaveGuard";
import type { SaveBarLabels } from "./UnsavedLeaveDialog.vue";

/**
 * GuardedSave — the whole "modify & save" affordance in one component: the
 * sticky bottom save/discard bar, the unsaved-changes leave dialog, and the
 * saving/saved lifecycle around the page's save function.
 *
 * Usage:
 *   <GuardedSave :dirty="isDirty" :on-save="onSave" :on-discard="onDiscard" />
 *
 * `onSave` may be async; GuardedSave wraps it — saving state, disabling the
 * buttons while in flight, flashing "✓ Saved" for 2s on success. Return
 * `false` from onSave to suppress the flash when the page handled an error
 * itself (toast); thrown errors also suppress it. `onDiscard` resets the
 * draft (synchronous). A spacer keeps the fixed bar from covering page
 * content, so pages don't need their own bottom padding.
 *
 * Styling: ships Tailwind utility classes using shadcn-ish tokens
 * (bg-background, bg-primary, text-muted-foreground, …) — bring your own
 * Tailwind with those tokens defined (see README).
 */
const props = withDefaults(
  defineProps<{
    dirty: boolean;
    /** The page's save function — may be async; return false to suppress the "✓ Saved" flash. */
    onSave: () => Promise<boolean | void> | boolean | void;
    /** The page's discard/reset — synchronous. */
    onDiscard: () => void;
    /** Shift the bar right of a fixed sidebar (default inset 16rem at lg). */
    sidebarInset?: boolean;
    /** Override the default sidebar inset classes (e.g. 'lg:left-72'). */
    insetClass?: string;
    /** Extra classes on the bar row. */
    barClass?: string;
    /** All user-facing strings (EN defaults). */
    labels?: Partial<SaveBarLabels> &
      Partial<{
        unsaved: string;
        saved: string;
        discard: string;
        save: string;
        saving: string;
      }>;
  }>(),
  {
    sidebarInset: true,
    insetClass: "lg:left-64",
    barClass: "",
    labels: () => ({}),
  },
);

/** Optional two-way saving state — bind `v-model:saving` when the page needs
 * to disable its inputs while the save is in flight. */
const saving = defineModel<boolean>("saving", { default: false });
const saved = ref(false);

const { confirmLeave, proceed } = useUnsavedLeaveGuard(
  computed(() => props.dirty),
  saving,
);

async function save(): Promise<void> {
  if (saving.value) return;
  saving.value = true;
  saved.value = false;
  try {
    const ok = await props.onSave();
    if (ok !== false) {
      saved.value = true;
      setTimeout(() => (saved.value = false), 2000);
    }
  } catch {
    /* the page's onSave reports its own errors — no flash */
  } finally {
    saving.value = false;
  }
}

async function saveAndProceed(): Promise<void> {
  await save();
  proceed();
}

function discard(): void {
  props.onDiscard();
}
</script>

<template>
  <!-- Spacer: the bar is fixed — keep it from covering page content. -->
  <div v-if="dirty || saved" class="h-20" aria-hidden="true"></div>

  <SaveBar
    :dirty="dirty"
    :saving="saving"
    :saved="saved"
    :sidebar-inset="sidebarInset"
    :inset-class="insetClass"
    :bar-class="barClass"
    :labels="labels"
    @save="save"
    @discard="discard"
  />

  <UnsavedLeaveDialog
    :open="confirmLeave"
    :saving="saving"
    :labels="labels"
    @stay="confirmLeave = false"
    @discard="
      () => {
        discard();
        proceed();
      }
    "
    @save="saveAndProceed"
  />
</template>
