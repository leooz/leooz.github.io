<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{ medias: { src: string; video: boolean }[]; alt: string }>()
</script>

<template>
  <div v-if="medias.length" class="galerie">
    <template v-for="(m, i) in medias" :key="m.src">
      <video v-if="m.video" :src="withBase(m.src)" :aria-label="`${alt} ${i + 1}`" controls muted loop playsinline preload="metadata" />
      <a v-else :href="withBase(m.src)" target="_blank" rel="noopener">
        <img :src="withBase(m.src)" :alt="`${alt} ${i + 1}`" loading="lazy" />
      </a>
    </template>
  </div>
  <p v-else>Les photos arrivent.</p>
</template>

<style scoped>
.galerie {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 24px;
}
.galerie img,
.galerie video {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
</style>
