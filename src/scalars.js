const { GraphQLScalarType, Kind } = require('graphql');

const LongScalar = new GraphQLScalarType({
  name: 'Long',
  description: '64-bit integer (e.g. epoch milliseconds), serialized as a number',
  serialize: value => Number(value),
  parseValue: value => Number(value),
  parseLiteral: ast => (ast.kind === Kind.INT ? Number(ast.value) : null),
});

function parseJsonLiteral(ast, variables) {
  switch (ast.kind) {
    case Kind.STRING:
    case Kind.BOOLEAN:
      return ast.value;
    case Kind.INT:
    case Kind.FLOAT:
      return Number(ast.value);
    case Kind.OBJECT: {
      const value = {};
      ast.fields.forEach(field => {
        value[field.name.value] = parseJsonLiteral(field.value, variables);
      });
      return value;
    }
    case Kind.LIST:
      return ast.values.map(value => parseJsonLiteral(value, variables));
    case Kind.NULL:
      return null;
    case Kind.VARIABLE:
      return variables ? variables[ast.name.value] : undefined;
    default:
      return undefined;
  }
}

const JSONScalar = new GraphQLScalarType({
  name: 'JSON',
  description: 'Arbitrary JSON value',
  serialize: value => value,
  parseValue: value => value,
  parseLiteral: parseJsonLiteral,
});

module.exports = { LongScalar, JSONScalar };
