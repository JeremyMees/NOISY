<script setup lang="ts">
defineEmits<{
  downloadImage: []
  generateNewSeed: []
}>()

const animated = defineModel<boolean>('animated')
const lightColor = defineModel<string>('lightColor')
const darkColor = defineModel<string>('darkColor')
</script>

<template>
  <div class="border border-default rounded-xl p-4 gap-2 flex flex-col">
    <h2 class="text-xl font-bold">
      Controls
    </h2>
    <USeparator />
    <div class="flex flex-col gap-2 pt-2">
      <span class="font-semibold text-sm">Light Color</span>
      <UColorPicker
        v-model="lightColor"
        :throttle="100"
        size="xs"
      />
    </div>
    <div class="flex flex-col gap-2 pb-2">
      <span class="font-semibold text-sm">Dark Color</span>
      <UColorPicker
        v-model="darkColor"
        :throttle="100"
        size="xs"
      />
    </div>
    <USeparator />
    <UCheckbox
      v-model="animated"
      label="Animate"
    />
    <UButton
      icon="bi:download"
      variant="subtle"
      color="neutral"
      @click="$emit('downloadImage')"
    >
      Download Image
    </UButton>
    <UButton
      icon="bi:arrow-clockwise"
      variant="subtle"
      color="neutral"
      @click="$emit('generateNewSeed')"
    >
      Generate New Seed
    </UButton>
  </div>
</template>
