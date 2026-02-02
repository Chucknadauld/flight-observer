import { Observer } from "./Observer";
import { Subject } from "./Subject";
import { FlightFeed } from "./FlightFeed";

export class DeltaObserver implements Observer {
  private prevLong: number | null = null;
  private prevLat: number | null = null;
  private prevVel: number | null = null;
  private prevAlt: number | null = null;

  update(subject: Subject): void {
    if (subject instanceof FlightFeed && subject._flight) {
      const f = subject._flight;

      // Only print deltas if we have previous data
      if (this.prevLong !== null) {
        console.log("--- Flight Delta Update ---");
        console.log(`Longitude Delta: ${f.longitude - this.prevLong}`);
        console.log(`Latitude Delta: ${f.latitude - this.prevLat!}`);
        console.log(`Velocity Delta: ${f.velocity - this.prevVel!}`);
        console.log(`Altitude Delta: ${f.geo_altitude - this.prevAlt!}`);
        console.log("");
      }

      // Update stored values for next time
      this.prevLong = f.longitude;
      this.prevLat = f.latitude;
      this.prevVel = f.velocity;
      this.prevAlt = f.geo_altitude;
    }
  }
}
