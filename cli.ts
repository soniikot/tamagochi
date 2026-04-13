import readline from "node:readline";

import { Tamagochi } from "./tamagochi";
import { printInstructions } from "./tamagochi";

const pet = new Tamagochi();
printInstructions(pet);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.setPrompt("tamagochi> ");

const intervalId = pet.start();

rl.prompt();

rl.on("line", (line) => {
  const command = line.trim().toLowerCase();
  if (!command) {
    rl.prompt();
    return;
  }
  switch (command) {
    case "feed":
      pet.feed();
      pet.status();
      break;
    case "water":
      pet.water();
      pet.status();
      break;
    case "clean":
      pet.clean();
      pet.status();
      break;
    case "pet":
      pet.pet();
      pet.status();
      break;
    case "status":
      pet.status();
      break;
    case "help":
      printInstructions(pet);
      break;
    case "quit":
      console.log("Bye!");
      clearInterval(intervalId);
      rl.close();
      process.exit(0);
      return;
    default:
      console.log("Unknown command. Type help for a list of commands.");
  }
  rl.prompt();
});

pet.on("poop", () => {
  rl.prompt();
});
