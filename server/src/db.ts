import { sql } from "bun";
import z from "zod";

const UserSchema = z.object({
  user_id: z.number(),
  name: z.string(),
});

export type User = z.infer<typeof UserSchema>;

export async function getUser(userId: number) {
  const rows = await sql`
    SELECT user_id, name
    FROM "user"
    WHERE user_id = ${userId}
  `;

  const user = UserSchema.optional().parse(rows[0]);
  return user;
}
