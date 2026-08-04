const mongoose = require('mongoose');
const UsuarioSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim:true
   
    },
apellido: {
        type: String,
        trim:true

    },
    email: {
        type: String,
            required: true,
        trim:true
        
    },
    password: {
             type: String,

    },
    registro:{
                type: String,
                default: Date.now()


    }
});

module.exports = mongoose.model('Usuario', UsuarioSchema);