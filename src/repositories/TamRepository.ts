import type TamRouteEntity from "@/entities/TamRouteEntity.ts";


export default interface TamRepository {
    getRoutesByDepartureAndDirection(departure : string, direction : string) : Promise<TamRouteEntity[]>
    getRoutesByDeparture(departure : string) : Promise<TamRouteEntity[]>
}
