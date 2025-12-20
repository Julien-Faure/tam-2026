<template>
    <div class="route-item-container">
        <div class="route-item-item">{{ line }}:</div>
        <div class="route-item-item">{{ departure }} -></div>
        <div class="route-item-item">{{ direction }} : </div>
        <div class="route-item-item">{{ delay }} sec</div>
    </div>
</template>


<script lang="ts">

import {Vue, Component, Prop} from 'vue-facing-decorator';

@Component({})
export default class RouteItem extends Vue {

    @Prop
    private line: string = "unknown";

    @Prop
    private departure: string = "unknown";

    @Prop
    private direction: string = "unknown";

    @Prop
    private delay: number = 0;

}
</script>


<style scoped>

.route-item-container {
    display: flex;
    flex-direction: row;
    gap: 10px;
}

</style>
