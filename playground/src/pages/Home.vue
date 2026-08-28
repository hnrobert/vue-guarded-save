<script setup lang="ts">
import { ref, computed } from "vue";
import { GuardedSave } from "@/index";

const original = ref("hello");
const draft = ref("hello");
const failMode = ref(false);
const shortcut = ref(false);
const isDirty = computed(() => draft.value !== original.value);

function onDiscard(): void {
  draft.value = original.value;
}

async function onSave(): Promise<boolean> {
  // Simulate a save; flip "fail mode" to see the no-flash error path.
  await new Promise((r) => setTimeout(r, 800));
  if (failMode.value) {
    console.error("save failed (expected)");
    return false;
  }
  original.value = draft.value;
  return true;
}
</script>

<template>
  <main class="mx-auto max-w-xl space-y-4 p-6">
    <h1 class="text-xl font-semibold">Dirty form</h1>
    <p class="text-sm text-muted-foreground">
      Edit the field → the bar slides up. Click "Other page" → the leave dialog.
      Toggle fail mode to see Save return false (no "✓ Saved" flash).
    </p>
    <input
      v-model="draft"
      class="h-9 w-full rounded-md border px-3 text-sm"
      placeholder="type to make dirty"
    />
    <label class="flex items-center gap-2 text-sm">
      <input v-model="failMode" type="checkbox" />
      fail mode
    </label>
    <label class="flex items-center gap-2 text-sm">
      <input v-model="shortcut" type="checkbox" />
      Cmd/Ctrl+S shortcut
    </label>

    <GuardedSave
      :dirty="isDirty"
      :on-save="onSave"
      :on-discard="onDiscard"
      :save-shortcut="shortcut"
    >
      <!-- Slotted save button (a "full replacement" demo — delete this
           template to get the default button back). -->
      <template #save="{ save, saving, disabled }">
        <button
          type="button"
          class="inline-flex h-8 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50"
          :disabled="disabled"
          @click="save()"
        >
          {{ saving ? "Saving…" : "Save (custom)" }}
        </button>
      </template>
    </GuardedSave>
  </main>
</template>
