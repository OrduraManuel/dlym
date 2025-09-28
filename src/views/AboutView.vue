<script setup>
import { ref, onMounted, watchEffect } from 'vue';
import { useLevelStore } from '@/stores'
import { storeToRefs } from 'pinia';

const levelStore = useLevelStore()
const { levels } = storeToRefs(levelStore)

async function  searchHandler() {
	await levelStore.getAllLevels();
  console.log('this are levels: ',levels.value)
  //await AuthorStore.getAllAuthors('Number');
}
onMounted(() => {
  searchHandler()   
})

</script>

<template>
  <div class="about" id="gianubaldo">
    <h1>Questi sono i livelli:</h1>
    <ul v-if="levels">
      <li v-for="l in levels" :key="l.id">{{ l.name }}</li>
    </ul>
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
