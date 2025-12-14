<script setup lang="ts">
import { PerlinNoise } from '~/utils/noise'

const nodes = 250
const noise = new PerlinNoise(nodes)
const canvas = ref<HTMLCanvasElement>()
const context = shallowRef<CanvasRenderingContext2D | null>()
const animated = ref(true)
const lastFrameTime = ref(0)
const frameInterval = 1000 / 30 // 30 FPS
const offset = ref(0)
const lightColor = ref('#ffffff')
const darkColor = ref('#000000')

const displaySize = computed(() => nodes * 2)

function drawNoise() {
  if (!context.value) return

  noise.drawNoise(
    context.value,
    nodes,
    displaySize.value,
    offset.value,
    lightColor.value,
    darkColor.value,
  )
}

function downloadImage() {
  if (!canvas.value) return

  const link = document.createElement('a')
  link.download = 'noise.png'
  link.href = canvas.value.toDataURL('image/png')
  link.click()
}

function generateNewSeed() {
  noise.seed(nodes)
  offset.value = 0
  drawNoise()
}

function animate(currentTime: number) {
  if (
    (currentTime - lastFrameTime.value >= frameInterval)
    && animated.value
  ) {
    offset.value += 0.25
    drawNoise()
    lastFrameTime.value = currentTime
  }

  requestAnimationFrame(animate)
}

onMounted(() => {
  if (canvas.value) {
    canvas.value.width = displaySize.value
    canvas.value.height = displaySize.value
    context.value = canvas.value.getContext('2d')

    if (context.value) {
      drawNoise()
      animate(0)
    }
  }
})
</script>

<template>
  <UApp>
    <UContainer>
      <AppHeader />
      <UMain class="py-8 flex gap-8 justify-center items-start">
        <div class="border border-default p-4 rounded-xl w-fit">
          <canvas
            ref="canvas"
            class="rounded-lg"
          />
        </div>

        <CanvasControls
          v-model:animated="animated"
          v-model:light-color="lightColor"
          v-model:dark-color="darkColor"
          @generate-new-seed="generateNewSeed"
          @download-image="downloadImage"
        />
      </UMain>
    </UContainer>
  </UApp>
</template>
