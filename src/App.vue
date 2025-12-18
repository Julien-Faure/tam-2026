<script lang="ts">

import {Vue} from "vue-facing-decorator";
import {Component} from "vue-facing-decorator";
import {useNetworkStore} from "@/stores/networkStore.ts";
import {useStopStore} from "@/stores/stopStore.ts";

@Component({
  methods: {useNetworkStore},
  components: {}
})
export default class App extends Vue {

  private async mounted(){
      try {
          await useStopStore().init();
      }catch (reason) {
          console.error(`Unable to init stops store : ${reason}`)
      }
  }

}
</script>

<template>
  <router-view />
</template>

<style scoped>
</style>
