# Backend - SoppErTopp

## Node apollo graphql server

run with `npm run start`

## Technologies

Server running on node with apollo graphql server. Data stored in `fungi.db` file in `sqliteDb` directory. A filebased DB is used for simplicity. The DB is accessed with
Prisma as ORM.

## Tips for development

### Prisma

To update DB schema update the `schema.prisma` file and run `npx prisma migrate dev --name some_name_for_the_db_migration`. This also creates a new prisma client in `node_modules/@prisma/client` directory. This client is used in the `src/index.ts` file to connect to the DB.
To update the prisma client run `npx prisma generate` command.
To view the DB in the prisma studio run `npx prisma studio` command.

### Apollo

The Apollo graphql server is running on `localhost:4000`. To view the graphql playground run `npm run start` command and go to `localhost:4000` in the browser.
The graphql schema is defined in the `src/schema.js` file. The schema has to align with the DB schema.
Queries and mutations are defined in the `src/schema.mts` file. And implemented in `src/index.js` as resolvers.

### GraphQL

API requests against the server can be made as simple HTTP POST requests to `localhost:4000` with a graphql query or mutation in the body of the body. For example:

```
# returns all fungi
query {
  fungi {
    id
    name
    description
  }
}
```
