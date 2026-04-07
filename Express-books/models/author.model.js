const {pgTable, uuid, varchar} = require('drizzle-orm/pg-core');

const authorTable = pgTable("authors",{
    id: uuid().primaryKey().defaultRandom(),
    firstName: varchar({length:15}).notNull(),
    lastName: varchar({length:15}),
    email: varchar({length:255}).notNull().unique(),
})
module.exports = authorTable;