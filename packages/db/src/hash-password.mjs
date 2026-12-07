import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline/promises";

async function main() {
  let password = process.argv[2];
  if (!password) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    password = (await rl.question("Mot de passe admin à hacher : ")).trim();
    rl.close();
  }
  if (!password || password.length < 8) {
    console.error("Le mot de passe doit contenir au moins 8 caractères.");
    process.exit(1);
  }

  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  const sessionSecret = randomBytes(32).toString("hex");

  console.log("\nÀ ajouter dans .env et dans les variables d'environnement Vercel :\n");
  console.log(`ADMIN_PASSWORD_HASH="scrypt:${salt}:${derived}"`);
  console.log(`ADMIN_SESSION_SECRET="${sessionSecret}"\n`);
}

main();
