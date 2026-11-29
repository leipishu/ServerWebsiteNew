<script setup lang="ts">
import { computed } from 'vue'
import type { BlockVariant } from '@/config/home'

const props = withDefaults(
  defineProps<{
    variant?: BlockVariant
    /** 方块棱长（px） */
    size?: number
    label?: string
  }>(),
  { variant: 'grass', size: 40, label: '' }
)

/**
 * 贴图取自 Minecraft 1.20.1 原版资源包（InventivetalentDev/minecraft-assets）。
 * 仅用于方块辨识，版权归 Mojang Studios 所有。
 */
const TEXTURES: Record<BlockVariant, { top: string; side: string }> = {
  grass: { top: '/blocks/grass_block_top.png', side: '/blocks/grass_block_side.png' },
  dirt: { top: '/blocks/dirt.png', side: '/blocks/dirt.png' },
  stone: { top: '/blocks/stone.png', side: '/blocks/stone.png' },
  diamond: { top: '/blocks/diamond_block.png', side: '/blocks/diamond_block.png' },
  gold: { top: '/blocks/gold_block.png', side: '/blocks/gold_block.png' },
  redstone: { top: '/blocks/redstone_block.png', side: '/blocks/redstone_block.png' },
  lapis: { top: '/blocks/lapis_block.png', side: '/blocks/lapis_block.png' },
  emerald: { top: '/blocks/emerald_block.png', side: '/blocks/emerald_block.png' }
}

const texture = computed(() => TEXTURES[props.variant])

const style = computed(() => ({ '--s': `${props.size}px` }))
</script>

<template>
  <span
    class="block-icon"
    :style="style"
    :role="label ? 'img' : 'presentation'"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  >
    <span class="block-icon__cube">
      <span
        class="block-icon__face block-icon__face--top"
        :style="{ '--tex': `url(${texture.top})` }"
      />
      <span
        class="block-icon__face block-icon__face--left"
        :style="{ '--tex': `url(${texture.side})` }"
      />
      <span
        class="block-icon__face block-icon__face--right"
        :style="{ '--tex': `url(${texture.side})` }"
      />
    </span>
  </span>
</template>

<style scoped>
.block-icon {
  --s: 40px;
  position: relative;
  display: inline-block;
  flex-shrink: 0;
  width: calc(var(--s) * 1.5);
  height: calc(var(--s) * 1.3);
  vertical-align: middle;
}

.block-icon__cube {
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--s);
  height: var(--s);
  margin: calc(var(--s) / -2) 0 0 calc(var(--s) / -2);
  transform-style: preserve-3d;
  transform: rotateX(-30deg) rotateY(-45deg);
}

.block-icon__face {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(var(--shade, transparent), var(--shade, transparent)), var(--tex);
  background-size: 100% 100%, 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  backface-visibility: hidden;
}

.block-icon__face--top {
  --shade: rgba(255, 255, 255, 0.08);
  transform: rotateX(90deg) translateZ(calc(var(--s) / 2));
}

.block-icon__face--left {
  --shade: rgba(0, 0, 0, 0.06);
  transform: translateZ(calc(var(--s) / 2));
}

.block-icon__face--right {
  --shade: rgba(0, 0, 0, 0.3);
  transform: rotateY(90deg) translateZ(calc(var(--s) / 2));
}
</style>
