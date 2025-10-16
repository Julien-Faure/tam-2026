<script lang="ts">

import {Vue} from "vue-facing-decorator";
import {Component} from "vue-facing-decorator";
import {useNetworkStore} from "@/stores/networkStore.ts";

@Component({
  methods: {useNetworkStore},
  components: {}
})
export default class App extends Vue {

  public mounted(){

  }

}
</script>

<template>
  <router-view />
</template>

<style scoped>
</style>
