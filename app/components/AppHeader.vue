<template>
  <UHeader :toggle="false">
    <template #title>
      <div class="flex items-center gap-2">
        <UIcon
          name="bi:noise-reduction"
          class="size-5"
        />
        <h1 class="text-xl font-bold">
          NOISY
        </h1>
      </div>
    </template>

    <template #right>
      <UTooltip text="Open on GitHub">
        <UButton
          color="neutral"
          variant="ghost"
          to="https://github.com/JeremyMees/NOISY"
          target="_blank"
          icon="bi:github"
          aria-label="GitHub"
        />
      </UTooltip>
    </template>
  </UHeader>
</template>
