<script setup lang="ts">
/**
 * Sticky bottom save/discard bar — slides up while there are unsaved changes
 * (or right after a successful save, to flash "✓ Saved" inline before
 * retracting). Pure presentation: the dirty/save/discard logic lives in the
 * caller (usually GuardedSave).
 */
withDefaults(
  defineProps<{
    dirty: boolean;
    saving: boolean;
    saved: boolean;
    /** Shift the bar right of a fixed sidebar at the lg breakpoint (the common
     * dashboard layout). Pass the sidebar width via `insetClass` when it isn't
     * the default 16rem (`lg:left-64`). */
    sidebarInset?: boolean;
    /** Classes added to the bar's fixed wrapper — overrides the default inset. */
    insetClass?: string;
    /** Extra classes on the outer row (e.g. max-width container tweaks). */
    barClass?: string;
    /** Extra classes appended to the Save button (default markup only). */
    saveClass?: string;
    /** Extra classes appended to the Discard button (default markup only). */
    discardClass?: string;
    labels?: Partial<{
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
    saveClass: "",
    discardClass: "",
    labels: () => ({}),
  },
);
const emit = defineEmits<{ save: []; discard: [] }>();
function onSave(): void {
  emit("save");
}
function onDiscard(): void {
  emit("discard");
}

const L = () => ({
  unsaved: "You have unsaved changes",
  saved: "✓ Saved",
  discard: "Discard",
  save: "Save changes",
  saving: "Saving…",
});
</script>

<template>
  <Transition name="savebar">
    <div
      v-if="dirty || saved"
      class="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur"
      :class="sidebarInset ? insetClass : ''"
    >
      <div
        class="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"
        :class="barClass"
      >
        <span class="text-sm text-muted-foreground">
          <template v-if="saved">{{ labels.saved ?? L().saved }}</template>
          <template v-else>{{ labels.unsaved ?? L().unsaved }}</template>
        </span>
        <div class="flex items-center gap-2">
          <slot name="discard" :discard="onDiscard" :disabled="saving || saved">
            <button
              type="button"
              class="inline-flex h-8 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-input bg-background px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              :class="discardClass"
              :disabled="saving || saved"
              @click="onDiscard"
            >
              {{ labels.discard ?? L().discard }}
            </button>
          </slot>
          <slot
            name="save"
            :save="onSave"
            :saving="saving"
            :saved="saved"
            :disabled="saving || saved"
          >
            <button
              type="button"
              class="inline-flex h-8 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              :class="saveClass"
              :disabled="saving || saved"
              @click="onSave"
            >
              {{
                saving
                  ? (labels.saving ?? L().saving)
                  : saved
                    ? (labels.saved ?? L().saved)
                    : (labels.save ?? L().save)
              }}
            </button>
          </slot>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.savebar-enter-active,
.savebar-leave-active {
  transition:
    transform 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.25s;
}
.savebar-enter-from,
.savebar-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
