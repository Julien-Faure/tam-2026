<template>
        <main>
            <h1>{{ actualStop }}</h1>
            <div class="route-container">
                <tam-route-tile v-for="line in routes.keys()" :line="line"/>
            </div>
        </main>
        <v-fab
            icon="mdi-magnify"
            variant="flat"
            color="primary"
            size="large"
            :style="{ position: 'fixed', bottom: '16px', right: '16px' }"
            @click="goTo('search')"
        />
</template>

<script lang="ts">
import {Vue, Component} from 'vue-facing-decorator';
import RouteItem from "@/components/RouteItem.vue";
import {useRouteStore} from "@/stores/routeStore.ts";
import TamRouteTile from "@/components/TamRouteTile.vue";
import { useRouter } from 'vuetify/lib/composables/router';
import {useStopStore} from "@/stores/stopStore.ts";

@Component({
    components: {TamRouteTile, RouteItem}
})
export default class HomeView extends Vue {
    private router = useRouter();
    private routes = useRouteStore().routes;

    private actualStop = useStopStore().actual;

    mounted() {

    }

    private goTo(target : string) : void{
        this.router!.push({ name: target });
    }

}
</script>

<style scoped>

main {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.route-container {
    min-width: 300px;
    width: 95vw;
    max-width: 800px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}
</style>
