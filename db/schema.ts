import { pgTable, serial, timestamp, varchar, text } from 'drizzle-orm/pg-core'

export const users = pgTable("users", {
    id: serial("id").primaryKey().notNull(),
    name: varchar("name", { length: 300 }).notNull(),
    email: text("email").notNull().unique(),
    role: varchar("role"),
    password: text("password").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});