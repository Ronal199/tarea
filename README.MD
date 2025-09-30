# Proyecto con Arquitectura Hexagonal (Ports & Adapters)

Este proyecto implementa una aplicación utilizando la arquitectura hexagonal (Ports & Adapters), separando claramente las capas de negocio, infraestructura y aplicación.

## Estructura del Proyecto

```
mi-app-hexagonal/
├── backend/
│   ├── src/
│   │   ├── core/                           # Capa de dominio (lógica de negocio)
│   │   │   ├── domain/                     # Entidades y reglas de negocio
│   │   │   │   ├── entities/               # Entidades de dominio
│   │   │   │   ├── value-objects/          # Objetos de valor
│   │   │   │   └── services/               # Servicios de dominio
│   │   │   └── use-cases/                  # Casos de uso de la aplicación
│   │   │
│   │   ├── application/                    # Capa de aplicación (puertos)
│   │   │   ├── ports/                      # Interfaces (puertos)
│   │   │   │   ├── input/                  # Puertos de entrada
│   │   │   │   └── output/                 # Puertos de salida
│   │   │   └── services/                   # Servicios de aplicación
│   │   │
│   │   ├── infrastructure/                 # Capa de infraestructura (adaptadores)
│   │   │   ├── repositories/               # Implementaciones de repositorios
│   │   │   │   └── sqlite/                 # Adaptadores para SQLite
│   │   │   ├── config/                     # Configuraciones
│   │   │   └── services/                   # Servicios externos
│   │   │
│   │   └── interfaces/                     # Adaptadores de entrada
│   │       ├── api/                        # API REST
│   │       │   ├── routes/                 # Rutas de la API
│   │       │   ├── controllers/            # Controladores
│   │       │   ├── middlewares/            # Middlewares
│   │       │   └── validators/             # Validadores
│   │       └── events/                     # Manejadores de eventos
│   │
│   ├── tests/                              # Pruebas
│   │   ├── unit/                           # Pruebas unitarias
│   │   ├── integration/                    # Pruebas de integración
│   │   └── e2e/                            # Pruebas end-to-end
│   │
│   ├── database.sqlite                     # Base de datos SQLite
│   ├── package.json                        # Dependencias del backend
│   ├── .env                                # Variables de entorno
│   └── server.js                           # Punto de entrada de la aplicación
│
├── frontend/
│   ├── src/
│   │   ├── core/                           # Lógica de negocio del frontend
│   │   │   ├── domain/                     # Modelos y entidades
│   │   │   └── services/                   # Servicios de dominio
│   │   │
│   │   ├── application/                    # Capa de aplicación
│   │   │   ├── ports/                      # Interfaces (puertos)
│   │   │   └── services/                   # Servicios de aplicación
│   │   │
│   │   ├── infrastructure/                 # Adaptadores de infraestructura
│   │   │   ├── api/                        # Cliente API
│   │   │   ├── storage/                    # Almacenamiento local
│   │   │   └── config/                     # Configuraciones
│   │   │
│   │   ├── ui/                             # Interfaz de usuario
│   │   │   ├── components/                 # Componentes reutilizables
│   │   │   │   ├── common/                 # Componentes comunes
│   │   │   │   └── specific/               # Componentes específicos
│   │   │   ├── pages/                      # Páginas de la aplicación
│   │   │   ├── hooks/                      # Custom hooks
│   │   │   ├── context/                    # Contextos de React
│   │   │   └── assets/                     # Recursos estáticos
│   │   │
│   │   ├── App.jsx                         # Componente principal
│   │   └── main.jsx                        # Punto de entrada
│   │
│   ├── public/                             # Archivos públicos
│   ├── package.json                        # Dependencias del frontend
│   ├── vite.config.js                      # Configuración de Vite
│   └── index.html                          # HTML principal
│
└── README.md                               # Documentación del proyecto
```

## Tecnologías Utilizadas

### Backend
- **Lenguaje**: Node.js con JavaScript
- **Base de datos**: SQLite utilizando better-sqlite3
- **Arquitectura**: Hexagonal (Ports & Adapters)

### Frontend
- **Framework**: React
- **Bundler**: Vite

## Principios de la Arquitectura Hexagonal

La arquitectura hexagonal (también conocida como Ports & Adapters) se basa en los siguientes principios:

1. **Independencia del dominio**: La lógica de negocio (core) es independiente de los detalles técnicos.
2. **Inversión de dependencias**: Las dependencias apuntan hacia el dominio.
3. **Puertos e interfaces**: Define interfaces claras para la comunicación entre capas.
4. **Adaptadores**: Implementan las interfaces para conectar con tecnologías específicas.

### Capas de la Arquitectura

1. **Core (Dominio)**: Contiene la lógica de negocio pura, entidades y reglas.
2. **Application (Aplicación)**: Define los puertos (interfaces) y coordina los flujos de la aplicación.
3. **Infrastructure (Infraestructura)**: Implementa los adaptadores para tecnologías específicas.
4. **Interfaces (UI/API)**: Proporciona puntos de entrada a la aplicación.

## Archivos Principales

### Backend
- `server.js`: Punto de entrada de la aplicación
- `src/core/domain/entities`: Definición de entidades de negocio
- `src/application/ports`: Interfaces para la comunicación entre capas
- `src/infrastructure/repositories/sqlite`: Implementaciones de repositorios con SQLite
- `src/interfaces/api/controllers`: Controladores de la API REST

### Frontend
- `main.jsx`: Punto de entrada de React
- `src/ui/components`: Componentes de la interfaz de usuario
- `src/infrastructure/api`: Cliente para comunicación con el backend
- `src/application/services`: Servicios de aplicación