<script setup lang="ts">
/**
 * Modal shown when the leave guard blocks navigation away from unsaved changes
 * (see useUnsavedLeaveGuard). Three outcomes: stay (dismiss), discard (reset
 * and leave), or save-and-leave.
 */
export interface SaveBarLabels {
  title: string;
  description: string;
  stay: string;
  discard: string;
  saveLeave: string;
}

withDefaults(
  defineProps<{
    open: boolean;
    saving?: boolean;
    labels?: Partial<SaveBarLabels>;
  }>(),
  {
    saving: false,
    labels: () => ({}),
  },
);
defineEmits<{ stay: []; discard: []; save: [] }>();

const L = () => ({
  title: "Unsaved changes",
  description: "Save or discard before leaving?",
  stay: "Stay",
  discard: "Discard",
  saveLeave: "Save & leave",
});
</script>

<template>
  <Transition name="fade">
    <div
      v-if="open"
      class="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      @click.self="$emit('stay')"
    >
      <div
        class="w-full max-w-sm rounded-xl border bg-background text-foreground shadow-lg"
      >
        <div class="space-y-1.5 p-6 pb-4">
          <h2 class="text-lg font-semibold leading-none tracking-tight">
            {{ labels.title ?? L().title }}
          </h2>
          <p class="text-sm text-muted-foreground">
            {{ labels.description ?? L().description }}
          </p>
        </div>
        <div class="flex gap-2 p-6 pt-0">
          <button
            type="button"
            class="flex h-9 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-input bg-background px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            @click="$emit('stay')"
          >
            {{ labels.stay ?? L().stay }}
          </button>
          <button
            type="button"
            class="flex h-9 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-input bg-background px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
            :disabled="saving"
            @click="$emit('discard')"
          >
            {{ labels.discard ?? L().discard }}
          </button>
          <button
            type="button"
            class="flex h-9 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
            :disabled="saving"
            @click="$emit('save')"
          >
            {{ labels.saveLeave ?? L().saveLeave }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
