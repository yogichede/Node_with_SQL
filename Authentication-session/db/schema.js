const {
  uuid,
  pgTable,
  varchar,
  text,
  timestamp,
  pgEnum,
}  = require('drizzle-orm/pg-core');

const userRoleEnum = pgEnum('user_role', ['USER', 'ADMIN']);

const usersTable = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  role: userRoleEnum().notNull().default('USER'),
  password: text().notNull(),
  salt: text().notNull(),
});

const userSessions = pgTable('user_session', {
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid()
    .references(() => usersTable.id)
    .notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});

module.exports = {
  usersTable,
  userSessions,
  userRoleEnum
};