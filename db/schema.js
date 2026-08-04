const {gql} = require("apollo-server"); 

const typeDefs = gql`
  type Curso{
    titulo: String
  }
  type CursoTecnologia{
    tecnologia: String
  }
    type Tecnologia{
    tecnologia: String
}
  type Usuario{
    id: ID
    nombre: String
    email: String
  }

  type Token{
    token: String
    usuario: Usuario
  }

  type Query{
    obtenerCursos: [Curso]
    obtenerCursosTecnologia: [CursoTecnologia]
    ObtenerTecnologia: [Tecnologia]
  }

  type Mutation{
    crearUsuario(input: UsuarioInput): String
    autenticarUsuario(input: AutenticarInput): Token
  }

  input UsuarioInput{
    nombre: String!
    apellido: String
    email: String!
    password: String!
  }

  input AutenticarInput{
    email: String!
    password: String!
  }
`;
module.exports = typeDefs;