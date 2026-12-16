<template>
  <div class="ui-background">
    <template v-if="glows">
      <div class="ui-glow ui-glow-left" />
      <div class="ui-glow ui-glow-right" />
    </template>
  </div>
</template>

<script setup lang="ts">
interface Props {
  glows?: boolean;
}

defineOptions({ name: 'UIBackground' });

withDefaults(defineProps<Props>(), {
  glows: false,
});
</script>

<style scoped>
.ui-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background-color: var(--sui-purple-900);
}

.ui-glow {
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}

.ui-glow-left {
  left: -50.42vw;
  bottom: -69.65vh;
  width: 73.9vw;
  height: 139.29vh;
  background: radial-gradient(
    50% 50% at 50% 50%,
    rgba(102, 46, 255, 0.5) 0%,
    rgba(18, 0, 68, 0) 100%
  );
  transform: rotate(-145.25deg);
}

.ui-glow-right {
  right: -12vw;
  bottom: -18vw;
  width: 40vw;
  aspect-ratio: 1;
  background: linear-gradient(
    113.42deg,
    #7c4dff 0%,
    #7342ff 24.23%,
    #6937ff 48.45%,
    #5e2bff 72.68%,
    #521bff 96.91%,
    #4300ff 121.13%
  );
  box-shadow:
    inset 6.84px 32.98px 41.07px 0 rgba(255, 255, 255, 0.51),
    0 17.42px 99.55px 0 rgba(94, 43, 255, 0.56);
  filter: blur(47.95px);
}
</style>
