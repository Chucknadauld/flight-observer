import { Observer } from "./Observer";
import { Subject } from "./Subject";
import { FlightFeed } from "./FlightFeed";

export class StatusObserver implements Observer {
  update(subject: Subject): void {
    if (subject instanceof FlightFeed && subject._flight) {
      const f = subject._flight;
      console.log("--- Flight Status Update ---");
      console.log(`ICAO24: ${f.icao24}`);
      console.log(`Callsign: ${f.callsign}`);
      console.log(`Country: ${f.origin_country}`);
      console.log(`Longitude: ${f.longitude}`);
      console.log(`Latitude: ${f.latitude}`);
      console.log(`Velocity: ${f.velocity} m/s`);
      console.log(`Altitude: ${f.geo_altitude} m`);
      console.log("");
    }
  }
}
