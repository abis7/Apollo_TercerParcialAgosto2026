const Usuario = require('../models/usuario');
const Proyecto = require('../models/proyecto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const resolvers = {
    Query: {
      
    },

    Mutation:{
        crearUsuario: async (_,{input})=>{
            const {email} = input;
            const existeUsuario = await Usuario.findOne({email});
            if(existeUsuario){
                throw new Error('El usuario ya existe');
            }
            try{
                const usuario = new Usuario(input);
                const salt = await bcrypt.genSalt(10);
                usuario.password = await bcrypt.hash(usuario.password, salt);
                await usuario.save();
                return "Usuario creado correctamente";
            }catch(error){
                console.log(error);
                throw error;
            }
            
        },
        autenticarUsuario: async (_,{input})=>{
            const {email, password} = input;
            const existeUsuario = await Usuario.findOne({email});
            if(!existeUsuario){
                throw new Error('El usuario no existe');
            }
            const passwordCorrecto = await bcrypt.compare(password, existeUsuario.password);
            if(!passwordCorrecto){
                throw new Error('Password incorrecto');
            }
            const token = jwt.sign(
                {id: existeUsuario.id, email: existeUsuario.email, nombre: existeUsuario.nombre},
                process.env.SECRETA,
                {expiresIn: '4h'}
            );
            return {
                token,
                usuario: {id: existeUsuario.id, nombre: existeUsuario.nombre, email: existeUsuario.email}
            };
        },
        nuevoProyecto: async (_, {input}) => {
            const proyecto = new Proyecto(input);
            await proyecto.save();
            return proyecto;
        },
        actualizarProyecto: async (_, {id, input}) => {
            const proyecto = await Proyecto.findById(id);
            if(!proyecto){
                throw new Error('Proyecto no encontrado');
            }
            const proyectoActualizado = await Proyecto.findOneAndUpdate(
                {_id: id},
                input,
                {new: true}
            );
            return proyectoActualizado;
        }
    }
}

module.exports = resolvers;