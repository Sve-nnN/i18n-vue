<script setup>
import HelloWorld from './components/HelloWorld.vue'
import ConsumeApi from './exercise/component/ConsumeApi.component.vue'
</script>

<template>
<ConsumeApi/>

  <pv-button @click="$i18n.locale='en'">en</pv-button>
  <pv-button @click="$i18n.locale='es'">es</pv-button>

</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
