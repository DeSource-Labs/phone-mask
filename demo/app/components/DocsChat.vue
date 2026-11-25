<template>
  <Context7Widget
    v-if="mounted"
    class="phone-mask-docs"
    library="/desource-labs/phone-mask"
    :custom-trigger="triggerSelector"
  />
</template>

<script setup lang="ts">
const mounted = ref(false);
const compact = ref(false);
// The footer changes buttons at 590px; the examples page always uses the big button.
const triggerSelector = computed(
  () => `.context7__button.big, .context7__button.${compact.value ? 'small' : 'medium'}`
);
let viewport: MediaQueryList | undefined;

const syncViewport = () => {
  compact.value = viewport?.matches ?? false;
};

onMounted(async () => {
  viewport = window.matchMedia('(max-width: 590px)');
  syncViewport();
  viewport.addEventListener('change', syncViewport);
  // Let the existing ClientOnly buttons render before the library binds its target.
  await nextTick();
  mounted.value = true;
});

onBeforeUnmount(() => {
  viewport?.removeEventListener('change', syncViewport);
});
</script>

<style scoped>
.phone-mask-docs[theme='dark'] {
  --c7-accent-contrast: var(--color-background);
  --c7-border-color: rgba(255, 255, 255, 0.18);
  --c7-control-background: rgba(255, 255, 255, 0.06);
  --c7-control-border: rgba(255, 255, 255, 0.2);
  --c7-control-color: var(--color-primary);
  --c7-error-background: rgba(220, 38, 38, 0.12);
  --c7-error-color: #fecaca;
  --c7-font-family: 'Nunito', sans-serif;
  --c7-footer-background: rgba(8, 8, 8, 0.88);
  --c7-focus-ring: rgba(255, 255, 255, 0.16);
  --c7-header-background: rgba(255, 255, 255, 0.04);
  --c7-message-assistant-background: rgba(255, 255, 255, 0.06);
  --c7-message-assistant-color: rgba(255, 255, 255, 0.9);
  --c7-message-user-background: rgba(255, 255, 255, 0.92);
  --c7-message-user-color: var(--color-background);
  --c7-muted-color: var(--color-tertiary);
  --c7-panel-background: rgba(0, 0, 0, 0.84);
  --c7-panel-backdrop-filter: blur(22px) saturate(120%);
  --c7-panel-color: var(--color-primary);
  --c7-panel-radius: 24px;
  --c7-panel-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 24px 72px rgba(0, 0, 0, 0.58);
}

.phone-mask-docs :deep([part~='title']) {
  letter-spacing: 0.03em;
}

.phone-mask-docs :deep([part~='assistant-message']),
.phone-mask-docs :deep([part~='tool-call']) {
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.phone-mask-docs :deep([part~='message'] pre),
.phone-mask-docs :deep([part~='tool-call'] pre) {
  background: var(--color-background);
  border: 1px solid var(--c7-border-color);
}
</style>
