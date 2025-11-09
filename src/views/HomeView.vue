<template>
    <v-app>
        <main>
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
            @click="ui.overlay = true"
        />
        <v-overlay v-model="ui.overlay">
            <v-card
                subtitle="This is a card subtitle"
                text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, ratione debitis quis est labore voluptatibus!"
                title="This is a title"
            ></v-card>
        </v-overlay>
    </v-app>
</template>

<script lang="ts">
import {Vue, Component} from 'vue-facing-decorator';
import TamRepositoryCSV from "@/repositories/TamRepositoryCSV.ts";
import RouteItem from "@/components/RouteItem.vue";
import type TamRouteEntity from "@/entities/TamRouteEntity.ts";
import {useRouteStore} from "@/stores/routeStore.ts";
import TamRouteTile from "@/components/TamRouteTile.vue";

@Component({
    components: {TamRouteTile, RouteItem}
})
export default class HomeView extends Vue {

    private routes = useRouteStore().routes;
    private ui = {
        overlay: false,
    }

    mounted() {
        new TamRepositoryCSV().getRoutesByDeparture("GARE ST-ROCH T1")
            .then(value => {
                console.log(value);
                useRouteStore().setRoutes(value);
            })
            .catch(console.error);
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
    min-width: 400px;
    width: 95vw;
    max-width: 800px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

</style>
