<template>
  <div class="min-h-screen bg-background text-foreground antialiased">
    <nav class="flex gap-4 border-b px-6 py-3 text-sm">
      <router-link to="/" class="font-medium hover:underline"
        >Home (dirty form)</router-link
      >
      <router-link to="/other" class="font-medium hover:underline"
        >Other page</router-link
      >
    </nav>
    <router-view />
  </div>
</template>
