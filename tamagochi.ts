import EventEmitter from "node:events";

export interface Tamagochi extends EventEmitter {
  hunger: number;
  thirst: number;
  badVibe: number;
  mood: number;
  age: number;
  alive: boolean;
  intervalId: null;
}

const PET_ART_ALIVE = [
  "      .-------------.",
  "     /   ^_____^     \\",
  "    |    ( o o )      | ",
  "     \\    > ^ <     /",
  "      \\___________/",
  "        | |   | |",
  "       _| |_ _| |_",
];

const PET_ART_DEAD = [
  "      .-------------.",
  "     /   x_____x     \\",
  "    |    ( T T )      |   ...rest in piece",
  "     \\    u   u     /",
  "      \\___________/",
  "        | |   | |",
  "       _| |_ _| |_",
];

export function printPetArt(alive: boolean) {
  const lines = alive ? PET_ART_ALIVE : PET_ART_DEAD;
  console.log("");
  for (const row of lines) {
    console.log(row);
  }
  console.log("");
}

export function printInstructions(pet: Tamagochi) {
  printPetArt(pet.alive);
  console.log("Tamagotchi — keep hunger, thirst, and mess under control; keep mood up.");
  console.log("");
  console.log("Commands:");
  console.log("  feed    — give food (lowers hunger)");
  console.log("  water   — give water (lowers thirst)");
  console.log("  clean   — tidy up (lowers bad vibe)");
  console.log("  pet     — show affection (raises mood)");
  console.log("  status  — see all stats");
  console.log("  help    — show this again");
  console.log("  quit    — exit");
  console.log("");
  console.log("Every minute, hunger and thirst rise, mood drops a bit, and your pet may make a mess.");
  console.log("");
}

export class Tamagochi extends EventEmitter {
  constructor() {
    super();
    this.age = 0;
    this.hunger = 0;
    this.thirst = 0;
    this.badVibe = 0;
    this.mood = 100;
    this.alive = true;
    this.intervalId = null;
  }

  feed() {
    if (!this.alive) {
      console.log("Your pet is gone. There is nothing to feed.");
      return;
    }
    this.hunger = Math.max(0, this.hunger - 10);
    console.log("You fed your pet. They look a little less hungry.");
  }

  water() {
    if (!this.alive) {
      console.log("Your pet is gone. There is no one to give water to.");
      return;
    }
    this.thirst = Math.max(0, this.thirst - 10);
    console.log("You gave water. Your pet laps it up happily.");
  }

  clean() {
    if (!this.alive) {
      console.log("Nothing to clean anymore.");
      return;
    }
    this.badVibe = 0;
    console.log("You cleaned up. The space feels fresher.");
  }

  pet() {
    if (!this.alive) {
      console.log("You reach out, but your pet is not there.");
      return;
    }
    this.mood = Math.min(100, this.mood + 10);
    console.log("You pet them. They seem happier.");
  }

  printStats() {
    if (!this.alive) {
      console.log("Your pet has passed away. Final stats are frozen.");
    }
    console.log({
      hunger: this.hunger,
      thirst: this.thirst,
      badVibe: this.badVibe,
      mood: this.mood,
      alive: this.alive,
      age: this.age,
    });
  }

  status() {
    this.printStats();
    printPetArt(this.alive);
  }

  poop() {
    this.badVibe = Math.min(100, this.badVibe + 10);
    console.log("Your pet needed to go — things got a bit messier. Try clean when you can.");
    this.emit("poop");
  }

  checkIfAlive(): boolean {
    if (!this.alive) {
      return false;
    }
    if (this.hunger >= 100 || this.thirst >= 100 || this.badVibe >= 100 || this.mood <= 0) {
      this.alive = false;
      return true;
    }
    return false;
  }

  start() {
    if (!this.alive) {
      return;
    }

    const intervalId = setInterval(() => {
      this.hunger = Math.min(100, this.hunger + 10);
      this.thirst = Math.min(100, this.thirst + 10);
      this.mood = Math.max(0, this.mood - 10);
      this.age++;
      if (Math.random() < 0.3) this.poop();

      const died = this.checkIfAlive();
      if (died) {
        console.log("Sorry — your pet did not make it. Game over.");
      }
    }, 60_000);

    return intervalId;
  }
}
