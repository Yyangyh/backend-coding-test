const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');
const { GraphQLError } = require('graphql');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');

const API_TOKEN = process.env.API_TOKEN || 'f3b9a1c7e5d248f0a6b8c2d4e9f1a3b5c7';
const PORT = Number(process.env.PORT) || 4000;

const server = new ApolloServer({ typeDefs, resolvers });

startStandaloneServer(server, {
  listen: { port: PORT },
  context: async ({ req }) => {
    const match = (req.headers.authorization || '').match(/^Bearer\s+(.+)$/i);
    if (!match || match[1] !== API_TOKEN) {
      throw new GraphQLError('Missing or invalid Bearer token', {
        extensions: { code: 'UNAUTHENTICATED', http: { status: 401 } },
      });
    }
    return {};
  },
}).then(({ url }) => {
  console.log(`GraphQL API ready at ${url}`);
});
