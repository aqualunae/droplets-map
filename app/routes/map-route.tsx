import type { Route } from "./+types/home";
import { Map } from "../map/map";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Droplets Map" },
    { name: "description", content: "A map of places that Droplets have been!" },
  ];
}

export default function MapRoute() {
  return <Map />;
}
