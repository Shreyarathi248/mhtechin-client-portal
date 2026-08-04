import fs from "fs/promises";
import path from "path";

const usersFile = path.join(process.cwd(), "data", "users.json");

export async function readUsers() {
    try {
        const data = await fs.readFile(usersFile, "utf8");
        return JSON.parse(data);
    } catch {
        return [];
    }
}

export async function saveUsers(users) {
    await fs.writeFile(usersFile, JSON.stringify(users, null, 2));
}