import type TamRouteEntity from "@/entities/TamRouteEntity.ts";


export default interface TamRepository {
    get_routes(departure : string, direction : string) : Promise<TamRouteEntity[]>
}
