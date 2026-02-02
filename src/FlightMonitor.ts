import { FlightFeed } from "./FlightFeed";
import { StatusObserver } from "./StatusObserver";
import { DeltaObserver } from "./DeltaObserver";

main();

function main() {
  let feed = new FlightFeed();

  // Create the observers
  let statusObserver = new StatusObserver();
  let deltaObserver = new DeltaObserver();

  // Attach them to the feed
  feed.attach(statusObserver);
  feed.attach(deltaObserver);

  // Start monitoring
  feed.start();
}
