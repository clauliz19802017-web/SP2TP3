
//------------------------PASO 3-a: Crear capa de persistencia con interfaz---------------------------//

//Este archivo establece una interfaz que define metodos CRUD
//Determina que cualquier clase de repositorio que implemente la interfaz cuente con estos métodos 
//mantiene la consistencia, facilita el mantenimiento y cambios futuros

class IRepository { //define una clase llamada IRepository>>no guarda datos sino que define métodos
    obtenerPorId(id) {
        throw new Error("Método 'obtenerPorId()' no implementado");
    }

      obtenerTodos() {
        throw new Error("Método 'obtenerTodos()' no implementado");
    }
      buscarPorAtributo(atributo, valor) {
        throw new Error("Método 'buscarPorAtributo()' no implementado");
    }
      obtenerMayoresDe30() {
        throw new Error("Método 'obtenerMayoresDe30()' no implementado");
    }
    
}//Todos los métodos lanzan un error para obligar a implementarlos

export default IRepository; //permite usarla en otros archivos