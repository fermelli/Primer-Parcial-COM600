const Trabajador = require("./models/Trabajador");

const resolvers = {
  obtenerTrabajadores: async () => {
    try {
      return await Trabajador.find();
    } catch (error) {
      console.log(error);

      throw new Error("Error al listar usuarios");
    }
  },
  obtenerTrabajador: async (parent, { id }) => {
    try {
      return Trabajador.findById(id);
    } catch (error) {
      console.log(error);

      throw new Error("Error al obtener usuario");
    }
  },
  crearTrabajador: async (parent, { input }) => {
    try {
      return Trabajador.insertOne(input);
    } catch (error) {
      console.log(error);

      throw new Error("Error al crear usuario");
    }
  },
  actualizarTrabajador: async (parent, { id, input }) => {
    try {
      return Trabajador.findOneAndUpdate(id, input);
    } catch (error) {
      console.log(error);

      throw new Error("Error al actualizar usuario");
    }
  },
  eliminarTrabajador: async (parent, { id }) => {
    try {
      return Trabajador.findByIdAndDelete(id);
    } catch (error) {
      console.log(error);

      throw new Error("Error al eliminar usuario");
    }
  },
};

module.exports = resolvers;
