const {
  GraphQLString,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLList,
  GraphQLSchema,
  GraphQLID,
} = require("graphql");
const {
  obtenerTrabajadores,
  obtenerTrabajador,
  crearTrabajador,
  actualizarTrabajador,
  eliminarTrabajador,
} = require("./resolvers");

const TrabajadorType = new GraphQLObjectType({
  name: "Trabajador",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    nombre: { type: new GraphQLNonNull(GraphQLString) },
    apellido: { type: new GraphQLNonNull(GraphQLString) },
    cedulaIdentidad: { type: new GraphQLNonNull(GraphQLString) },
    cargo: { type: new GraphQLNonNull(GraphQLString) },
    departamento: { type: new GraphQLNonNull(GraphQLString) },
    fechaIngreso: { type: new GraphQLNonNull(GraphQLString) },
  }),
});

const CrearTrabajadorType = new GraphQLInputObjectType({
  name: "TrabajadorInput",
  fields: {
    nombre: { type: new GraphQLNonNull(GraphQLString) },
    apellido: { type: new GraphQLNonNull(GraphQLString) },
    cedulaIdentidad: { type: new GraphQLNonNull(GraphQLString) },
    cargo: { type: new GraphQLNonNull(GraphQLString) },
    departamento: { type: new GraphQLNonNull(GraphQLString) },
    fechaIngreso: { type: new GraphQLNonNull(GraphQLString) },
  },
});

const ActualizarTrabajadorType = new GraphQLInputObjectType({
  name: "ActualizarTrabajadorInput",
  fields: {
    nombre: { type: GraphQLString },
    apellido: { type: GraphQLString },
    cedulaIdentidad: { type: GraphQLString },
    cargo: { type: GraphQLString },
    departamento: { type: GraphQLString },
    fechaIngreso: { type: GraphQLString },
  },
});

const QueryType = new GraphQLObjectType({
  name: "Query",
  fields: () => ({
    obtenerTrabajadores: {
      type: new GraphQLList(TrabajadorType),
      resolve: obtenerTrabajadores,
    },
    obtenerTrabajador: {
      type: TrabajadorType,
      args: { id: { type: new GraphQLNonNull(GraphQLID) } },
      resolve: obtenerTrabajador,
    },
  }),
});

const MutationType = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    crearTrabajador: {
      type: TrabajadorType,
      args: {
        input: { type: new GraphQLNonNull(CrearTrabajadorType) },
      },
      resolve: crearTrabajador,
    },
    actualizarTrabajador: {
      type: TrabajadorType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
        input: { type: new GraphQLNonNull(ActualizarTrabajadorType) },
      },
      resolve: actualizarTrabajador,
    },
    eliminarTrabajador: {
      type: TrabajadorType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
      },
      resolve: eliminarTrabajador,
    },
  },
});

const schema = new GraphQLSchema({ query: QueryType, mutation: MutationType });

module.exports = schema;
