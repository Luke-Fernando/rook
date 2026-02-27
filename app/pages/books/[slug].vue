<script lang="ts" setup>
const route = useRoute()
const { data: page } = await useAsyncData(route.path, () => {
  return queryCollection('books').path(route.path).first()
})
</script>

<template>
  <main class="container mx-auto">
    <section v-if="page" class="w-full prose max-w-full prose-img:mx-auto font-serif prose-a:text-blue-400
    prose-a:text-base prose-a:underline prose-p:leading-6 prose-a:leading-0 prose-h2:text-4xl!">
      <ContentRenderer :value="page" />
    </section>
    <div v-else>
      Page not found
    </div>
  </main>
</template>
