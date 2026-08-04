const { ApolloServer, gql } = require("apollo-server");
const typeDefs = require("./db/schema");
const resolvers = require("./db/resolvers");
const conecarDB = require("./config/db");

conecarDB();

const server = new ApolloServer({typeDefs, resolvers});

server.httpServer.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {

    process.exit(0);
  }
  throw err;
});

server.listen().then(({ url }) => {
  console.log(`Servidor listo en la URL ${url}`);
});
