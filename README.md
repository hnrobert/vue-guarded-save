# vue-guarded-save

Save bar + unsaved-changes leave guard + saving lifecycle — in one Vue 3 component.

<img src="assets/demo-bar.png" alt="Demo Bar" width="600">

<img src="assets/demo-guard.png" alt="Demo Guard" width="600">

## Install

```bash
pnpm add vue-guarded-save
```

Peer deps: `vue ^3.4`, `vue-router ^4`.

## Use

```vue
<script setup lang="ts">
import { GuardedSave } from "vue-guarded-save";
const isDirty = computed(() => draft.value !== original.value);
async function onSave() {
  await save();
  return true;
} // return false → no "✓ Saved" flash
function onDiscard() {
  draft.value = original.value;
}
</script>

<template>
  <GuardedSave :dirty="isDirty" :on-save="onSave" :on-discard="onDiscard" />
</template>
```

`GuardedSave` wraps everything: the sticky save/discard bar, the leave dialog,
and the saving/saved lifecycle (flashing "✓ Saved" 2s on success). `onSave`
may be async and return `false` (or throw) to suppress the flash when your
page reports the error itself. A spacer keeps the fixed bar from covering
content — no bottom padding needed on your page.

### Props

| Prop             | Type                                    | Default        | Purpose                                                                      |
| ---------------- | --------------------------------------- | -------------- | ---------------------------------------------------------------------------- |
| `dirty`          | boolean                                 | —              | Show the bar / arm the leave guard.                                          |
| `onSave`         | `() => boolean \| void \| Promise<...>` | —              | The page's save; wrapped with saving state. Return `false` → no flash.       |
| `onDiscard`      | `() => void`                            | —              | Resets the page's draft.                                                     |
| `sidebarInset`   | boolean                                 | `true`         | Shift the bar right of a fixed `lg:left-64` sidebar; `false` for full width. |
| `insetClass`     | string                                  | `'lg:left-64'` | Override the inset (e.g. `'lg:left-72'`).                                    |
| `barClass`       | string                                  | `''`           | Extra classes on the bar row.                                                |
| `labels`         | object                                  | EN strings     | Override any user-facing string.                                             |
| `v-model:saving` | boolean                                 | —              | Optional mirror of the saving state — bind to disable your inputs mid-save.  |

Also exported separately: `SaveBar` (presentation only), `UnsavedLeaveDialog`,
and `useUnsavedLeaveGuard(isDirty, saving)` if you want to compose your own.

## Styling

Ships Tailwind utility classes against shadcn-style tokens (`bg-background`,
`bg-primary`, `text-muted-foreground`, …). Bring your own Tailwind v4 and
define those tokens (see `playground/src/style.css` for a minimal set).

## License

[MIT](LICENSE)
