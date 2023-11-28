# Backend - SoppErTopp

This directory contains the backend code of the SoppErTopp web application. To read more about the frameworks, libraries and technologies used, please see the [root README](/README.md). For development, see [How to update](#how-to-update).

---

### Running only the backend servers

Open a new terminal in the project and navigate to the backend folder by executing the following command in the terminal:

```
cd backend/
```

Make sure that all necessary dependencies are installed by executing:

```
npm i
```

Then, run the Apollo Server by executing:

```
npm run apollo
```

And, run the Express Server by executing:

```
npm run express
```

The servers are now ready for requests on the local addresses provided in the terminal.

---

### How to update

#### Prisma

To update the database schema, update the [schema.prisma](/backend/prisma/schema.prisma) file and execute

```
npx prisma migrate dev --name some_name_for_the_db_migration
```

where `some_name_for_the_db_migration` is replaced by a description of the changes written in snake_case.

This also creates a new prisma client in the `node_modules/@prisma/client` directory. This client is used in the `src/index.ts` file to connect to the DB. Therefore, after a migration, it is necessary to update the prisma client by executing

```
npx prisma generate
```

To view the data stored in the database, or manually create and delete records, access the Prisma Studio UI by executing

```
npx prisma studio
```

The address shown in your terminal is the one you have to go to in your browser to access the terminal

#### Apollo

The Apollo Server is running on `localhost:4000`. To view the GraphQL playground, run the server as described in [Running only the backend servers](#running-only-the-backend-servers) and go to `localhost:4000` in the browser. This is where you can create query and mutation strings to be used in Apollo Client requests in the frontend.

Queries and mutations are defined in the [schema.mts](/backend/src/schema.mts) file, the implementations of which are defined in [index.ts](/backend/src/index.ts) as resolvers.

---

#### Express

The Express Server is running on `localhost:4040`. This is a simple server that serves the images and other static files the app uses.

The server is configured and run through [server.ts](/backend/src/server.ts).

### Resources

-   [Apollo Server docs](https://www.apollographql.com/docs/apollo-server/)
-   [GraphQL docs](https://graphql.org/learn/)
-   [Prisma docs](https://www.prisma.io/docs)
-   [Express docs](https://expressjs.com/en/starter/installing.html)
