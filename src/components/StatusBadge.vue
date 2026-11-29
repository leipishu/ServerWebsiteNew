<script setup lang="ts">
import { computed } from 'vue'
import { statusMeta, type ReviewStatus } from '@/config/records'

const props = defineProps<{ status: ReviewStatus }>()
const meta = computed(() => statusMeta[props.status])
</script>

<template>
  <span class="status" :class="`status--${meta.tone}`">
    <span class="status__dot" aria-hidden="true" />
    {{ meta.label }}
  </span>
</template>

<style scoped>
.status {
  --tone: var(--grass);
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 2px 9px;
  border: 1px solid color-mix(in srgb, var(--tone) 55%, var(--border));
  background: color-mix(in srgb, var(--tone) 12%, transparent);
  color: var(--tone);
  font-size: 12px;
  font-weight: 800;
  white-space: nowrap;
}

.status--ok {
  --tone: var(--grass);
}
.status--wait {
  --tone: var(--text-faint);
}
.status--warn {
  --tone: var(--gold);
}
.status--bad {
  --tone: var(--redstone);
}

.status__dot {
  width: 7px;
  height: 7px;
  background: var(--tone);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--tone) 22%, transparent);
}
</style>
