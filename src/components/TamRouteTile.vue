<template>
    <main :style="`background-color: #${ui.color}`">
        <h1>Ligne {{ ui.line }}</h1>
        <div class="direction" v-for="[v,k] in ui.directions.entries()">
            <h2>Direction <b>{{ v }}</b></h2>
            <div class="delay-container">
                <v-chip variant="elevated"  color="white" v-for="d in k">{{ d }} min</v-chip>
            </div>
        </div>
    </main>
</template>

<script lang="ts">
import {Vue, Component, Prop} from 'vue-facing-decorator';
import {isNotUndefined} from "@/utils/TypeScript.ts";
import {useRouteStore} from "@/stores/routeStore.ts";
import {watch} from "vue";

@Component({})
export default class TamRouteTile extends Vue {

    @Prop
    private line?: string;

    private ui = {
        line: "?",
        color: "#000000",
        directions: new Map<string, number[]>(),
    }

    mounted() {
        this.refreshUi();

        watch(
            () => this.line,
            () => this.refreshUi()
        )
    }

    private refreshUi() {
        if (isNotUndefined(this.line)) {
            const routes = useRouteStore().routes.get(this.line!);
            console.log(this.line, routes);
            if (isNotUndefined(routes)) {
                this.ui.line = this.line!;
                routes!.forEach(route => {
                    this.ui.color = route.color;
                    let delay = this.toMinute(route.delay);
                    if (this.ui.directions.has(route.direction))
                        this.ui.directions.get(route.direction)!.push(delay);
                    else
                        this.ui.directions.set(route.direction, [delay]);
                });
            }
        }
    }

    private toMinute(value: number) : number {
        return Math.floor(value / 60);
    }

}
</script>

<style scoped>

main {
    display: flex;
    flex-direction: column;
    align-items: start;

    border-radius: 20px;
    box-shadow: 4px 4px 10px black;
}

h1, div.direction {
    color: white;
}

h1 {
    height: 60px;
    width: 100%;
    margin-left: 5px;

    display: flex;
    align-items: end;

    border-bottom-style: solid;
    border-bottom-color: gray;
    border-bottom-width: 2px;

    font-size:  2.2em;
}

div.direction {
    height: 90px;
    width: 100%;
}

div.direction h2 {
    margin-left: 5px;
    font-size: 1.1em;
}

div.delay-container {
    display: flex;
    flex-direction: row;
    justify-content: end;
    gap: 10px;
}
</style>
