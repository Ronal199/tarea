# Aplicación de Gestión de Tareas con Arquitectura Hexagonal

## Descripción General

Este proyecto implementa una aplicación completa de gestión de tareas utilizando la arquitectura hexagonal (también conocida como Ports & Adapters). La aplicación permite crear, editar, eliminar y cambiar el estado de tareas, con un frontend moderno en React y un backend en Node.js con SQLite.

## Arquitectura Hexagonal (Ports & Adapters)

La arquitectura hexagonal es un patrón de diseño que permite crear aplicaciones donde la lógica de negocio está completamente aislada de los detalles técnicos como bases de datos, frameworks o interfaces de usuario. Esto se logra mediante:

### Capas Principales

1. **Dominio (Core)**: 
   - Contiene las entidades de negocio (como `Task`)
   - Define las reglas y lógica de negocio
   - Es independiente de cualquier tecnología externa

2. **Puertos (Ports)**:
   - Interfaces que definen cómo se comunica el dominio con el exterior
   - **Puertos de entrada**: Definen cómo se puede usar el dominio (casos de uso)
   - **Puertos de salida**: Definen qué necesita el dominio del exterior (repositorios)

3. **Adaptadores (Adapters)**:
   - Implementan los puertos para conectar con tecnologías específicas
   - **Adaptadores de entrada**: Controladores REST, interfaces de usuario
   - **Adaptadores de salida**: Implementaciones de repositorios (SQLite)

### Beneficios de esta Arquitectura

- **Testabilidad**: La lógica de negocio puede probarse de forma aislada
- **Flexibilidad**: Fácil cambio de tecnologías sin afectar el dominio
- **Mantenibilidad**: Separación clara de responsabilidades
- **Evolución**: Permite que diferentes partes evolucionen independientemente

## Estructura Detallada del Proyecto

### Backend

```
backend/
├── src/
│   ├── core/                           # Capa de dominio
│   │   ├── domain/
│   │   │   └── entities/
│   │   │       └── Task.js             # Entidad principal de tarea
│   │   └── use-cases/
│   │       └── TaskUseCases.js         # Casos de uso para tareas
│   │
│   ├── application/                    # Capa de aplicación
│   │   └── ports/
│   │       ├── input/
│   │       │   └── TaskService.js      # Puerto de entrada para tareas
│   │       └── output/
│   │           └── TaskRepository.js   # Puerto de salida para repositorio
│   │
│   ├── infrastructure/                 # Capa de infraestructura
│   │   └── repositories/
│   │       └── sqlite/
│   │           └── TaskRepositorySQLite.js # Implementación SQLite
│   │
│   └── interfaces/                     # Adaptadores de entrada
│       └── api/
│           ├── routes/
│           │   └── taskRoutes.js       # Rutas de la API
│           └── controllers/
│               └── taskController.js   # Controlador de tareas
│
├── database.js                         # Configuración de la base de datos
└── server.js                           # Punto de entrada
```

### Frontend

```
frontend/
├── src/
│   ├── ui/                             # Interfaz de usuario
│   │   ├── components/
│   │   │   └── Header.jsx              # Componente de cabecera
│   │   ├── pages/
│   │   │   ├── TaskList.jsx            # Lista de tareas
│   │   │   └── TaskForm.jsx            # Formulario de tareas
│   │   └── assets/
│   │       └── index.css               # Estilos de la aplicación
│   │
│   ├── infrastructure/
│   │   └── api/
│   │       └── taskApi.js              # Cliente API para tareas
│   │
│   ├── App.jsx                         # Componente principal
│   └── main.jsx                        # Punto de entrada
│
└── vite.config.js                      # Configuración de Vite
```

## Flujo de Datos en la Aplicación

1. **Frontend a Backend**:
   - El usuario interactúa con la interfaz (TaskList.jsx, TaskForm.jsx)
   - Las acciones se envían al backend mediante llamadas API (axios)
   - Las peticiones llegan a las rutas definidas en taskRoutes.js

2. **Dentro del Backend**:
   - El controlador (taskController.js) recibe las peticiones
   - El controlador utiliza los casos de uso (TaskUseCases.js)
   - Los casos de uso implementan la lógica de negocio usando la entidad Task
   - Los casos de uso utilizan el repositorio a través de la interfaz TaskRepository

3. **Persistencia de Datos**:
   - El repositorio SQLite (TaskRepositorySQLite.js) implementa TaskRepository
   - Se comunica con la base de datos SQLite para guardar/recuperar datos
   - La configuración de la base de datos se maneja en database.js

## Implementación Técnica

### Backend

- **Node.js**: Entorno de ejecución
- **Express**: Framework para la API REST
- **SQLite con better-sqlite3**: Base de datos ligera
- **Middleware**: Manejo de CORS, parsing de JSON

### Frontend

- **React**: Biblioteca para construir la interfaz de usuario
- **React Router**: Navegación entre páginas
- **Axios**: Cliente HTTP para comunicación con el backend
- **CSS Moderno**: Diseño responsive con variables CSS y animaciones

## Características de la Aplicación

- **Gestión Completa de Tareas**: Crear, leer, actualizar y eliminar tareas
- **Estados de Tareas**: Pendiente, En Progreso, Completada
- **Interfaz Moderna**: Diseño atractivo con animaciones y efectos visuales
- **Experiencia de Usuario Mejorada**: Feedback visual, validación de formularios
- **Diseño Responsive**: Adaptable a diferentes tamaños de pantalla

## Cómo Ejecutar la Aplicación

### Requisitos Previos

- Node.js (v14 o superior)
- npm o yarn

### Pasos para Ejecutar

1. **Clonar el repositorio**:
   ```bash
   git clone <url-del-repositorio>
   cd mi-app-hexagonal
   ```

2. **Configurar y ejecutar el Backend**:
   ```bash
   cd backend
   npm install
   npm start
   ```
   El servidor se iniciará en http://localhost:3000

3. **Configurar y ejecutar el Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   La aplicación estará disponible en http://localhost:5173

## Aspectos Destacados del Código

### Inicialización de la Base de Datos (backend/database.js)

```javascript
// Inicialización asíncrona de la base de datos
async function initializeDatabase() {
  // Creación de la estructura de la base de datos
  // Definición de tablas y relaciones
}
```

### Casos de Uso (backend/src/core/use-cases/TaskUseCases.js)

```javascript
// Implementación de la lógica de negocio
class TaskUseCases {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }
  
  async getAllTasks() {
    // Lógica para obtener todas las tareas
  }
  
  async createTask(taskData) {
    // Validación y creación de tareas
  }
  
  // Otros métodos...
}
```

### Componente de Lista de Tareas (frontend/src/ui/pages/TaskList.jsx)

```jsx
// Componente React para mostrar y gestionar tareas
function TaskList() {
  const [tasks, setTasks] = useState([]);
  
  // Obtener tareas del backend
  useEffect(() => {
    const fetchTasks = async () => {
      // Lógica para obtener tareas
    };
    fetchTasks();
  }, []);
  
  // Renderizado de la interfaz de usuario
  return (
    <div className="task-list-container">
      {/* Contenido del componente */}
    </div>
  );
}
```

## Mejoras y Extensiones Posibles

1. **Autenticación de Usuarios**: Implementar login y registro
2. **Categorías para Tareas**: Permitir organizar tareas por categorías
3. **Filtros y Búsqueda**: Añadir capacidades de filtrado y búsqueda
4. **Notificaciones**: Sistema de recordatorios y notificaciones
5. **Modo Offline**: Soporte para funcionamiento sin conexión
6. **Tests Automatizados**: Ampliar la cobertura de pruebas

## Conclusión

Esta aplicación demuestra la implementación práctica de la arquitectura hexagonal en un proyecto full-stack. La separación clara entre la lógica de negocio y los detalles técnicos permite una mayor flexibilidad, mantenibilidad y testabilidad del código.

La arquitectura hexagonal no solo es un patrón de diseño teórico, sino una forma práctica de estructurar aplicaciones que facilita su evolución y adaptación a cambios futuros.