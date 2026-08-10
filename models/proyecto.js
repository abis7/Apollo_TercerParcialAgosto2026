const mongoose = require('mongoose');
const ProyectoSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    registro: {
        type: String,
        default: Date.now()
    }
});

module.exports = mongoose.model('Proyecto', ProyectoSchema);
