import type TamRouteEntity from "@/entities/TamRouteEntity.ts";


export default interface TamRepository {
    getRoutesByDeparture(departure : string) : Promise<TamRouteEntity[]>
    getALlDepartures() : Promise<string[]>
}
