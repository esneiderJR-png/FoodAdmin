
# APEX

## Descripción del proyecto

APEX es una aplicación web administrativa desarrollada como parte del programa de Análisis y Desarrollo de Software (ADSO) del SENA.

Su objetivo es facilitar la administración de productos gastronómicos, categorías, países, usuarios y roles mediante el consumo de una API REST.

## Integrantes

- Emanuel Hoyos
- Esneider

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Bootstrap Icons
- Font Awesome
- Fetch API
- Axios
- API REST
- JWT
- Git
- GitHub

## Funcionalidades

### Autenticación

- Inicio de sesión.
- Almacenamiento del token JWT.
- Control de sesión desde el frontend.
- Cierre de sesión.

### Dashboard

- Resumen de información.
- Estadísticas generales.
- Accesos rápidos a los módulos.

### Productos

- Listado de productos.
- Consulta de detalles.
- Creación, edición y eliminación.
- Búsqueda por nombre.
- Filtros por país y categoría.
- Gestión de disponibilidad.
- Visualización de imágenes.
- Validación de formularios.

### Categorías

- Listado de categorías.
- Consulta de detalles.
- Creación, edición y eliminación.
- Validación de formularios.
- Manejo de restricciones de eliminación.

### Países

- Listado de países.
- Consulta de detalles.
- Creación, edición y eliminación.
- Búsqueda de países.
- Visualización de relaciones.

### Usuarios

- Listado de usuarios.
- Consulta de detalles.
- Creación, edición y eliminación.
- Asignación de roles.
- Validación de formularios.

### Roles

- Consulta de roles disponibles mediante la API.

## Diseño

APEX cuenta con una interfaz administrativa que integra:

- Menú lateral de navegación.
- Barra superior.
- Identidad visual personalizada.
- Ventanas modales.
- Notificaciones.
- Tablas dinámicas.
- Diseño responsive para computadores, tablets y celulares.

## Distribución de responsabilidades

### Emanuel

- Módulo de productos.
- Módulo de categorías.
- Módulo de usuarios.
- Módulo de roles.
- Integración de interfaces y estilos.
- Pruebas funcionales.

### Esneider

- Autenticación.
- Dashboard.
- Configuración de servicios HTTP.
- Módulo de países.
- Relaciones entre países, productos y categorías.

### Trabajo conjunto

- Integración de módulos.
- Control de versiones.
- Unificación del diseño.
- Pruebas de funcionamiento.

## Estructura del proyecto

    FoodAdmin/
    ├── assets/
    │   ├── css/
    │   ├── images/
    │   └── js/
    │       ├── components/
    │       ├── config/
    │       ├── modules/
    │       ├── services/
    │       ├── utils/
    │       └── app.js
    ├── index.html
    └── README.md

## Instalación y ejecución

1. Clonar el repositorio:

       git clone https://github.com/esneiderJR-png/FoodAdmin.git

2. Configurar el backend proporcionado para la evaluación.

3. Instalar las dependencias del backend:

       npm install

4. Configurar las variables de entorno autorizadas.

5. Iniciar el backend:

       npm run dev

6. Verificar que la API esté disponible en:

       http://localhost:3001/api

7. Abrir el archivo index.html mediante Live Server.

## Seguridad y consideraciones

El frontend utiliza tokens JWT para realizar solicitudes a la API.

El backend proporcionado para la evaluación funciona en un entorno de desarrollo. La aplicación requiere verificar y reforzar la validación de tokens y los permisos del servidor antes de utilizarse en producción.

Las credenciales y los archivos de configuración confidenciales no deben publicarse en GitHub.

Las imágenes de los productos se almacenan como URL en la base de datos. Su disponibilidad depende de los servidores externos y sus derechos de uso deben verificarse antes de una publicación comercial.

## Estado del proyecto

Frontend integrado y funcionalidades principales comprobadas en el entorno de desarrollo.

## Formación

Servicio Nacional de Aprendizaje - SENA

Análisis y Desarrollo de Software (ADSO)

2026

## Distribución de Fetch API y Axios

La aplicación implementa ambos mecanismos para consumir los servicios REST.

| Archivo | Tecnología | Métodos HTTP |
|---|---|---|
| authService.js | Fetch API | POST, GET |
| productService.js | Fetch API | GET, POST, PUT, DELETE |
| userService.js | Fetch API | GET, POST, PUT, DELETE |
| categoryService.js | Axios | GET, POST, PUT, DELETE |
| countryService.js | Axios | GET, POST, PUT, DELETE |
| roleService.js | Axios | GET |

Los servicios se encuentran en assets/js/services/.

## Programación asíncrona

La aplicación utiliza los siguientes mecanismos:

- async y await: ejecución y espera de peticiones HTTP.
- then, catch y finally: gestión de promesas en el módulo de categorías.
- try, catch y finally: manejo de resultados, errores y finalización de operaciones.
- Promise.all(): ejecución concurrente de peticiones en el dashboard, formularios y consultas relacionadas.
- Actualización dinámica del DOM sin recargar completamente la página.

## Manejo del token JWT

La configuración HTTP se encuentra en assets/js/config/api.js.

- El token se recibe al iniciar sesión.
- Se almacena en localStorage.
- Se adjunta mediante el encabezado Authorization con el esquema Bearer.
- Se utiliza un interceptor para las peticiones realizadas mediante la instancia personalizada de Axios.
- Se consulta el perfil para comprobar la sesión.
- El token se elimina al cerrar sesión.
- Las contraseñas no se almacenan en localStorage.

La validación efectiva de tokens y permisos depende del backend.

## Flujo de trabajo Git

El proyecto se desarrolló mediante las siguientes ramas:

- main
- develop
- feature/auth
- feature/products
- feature/categories
- feature/countries
- feature/users-roles
- feature/integration
- release/1.0.0
- feature/documentation

Las ramas de funcionalidades se combinaron inicialmente en una rama de integración conjunta, conservando los commits individuales de los integrantes.

Posteriormente se realizaron los siguientes Pull Requests:

- Pull Request #1: feature/integration hacia develop.
- Pull Request #2: develop hacia release/1.0.0.
- Pull Request #3: release/1.0.0 hacia main.

Este procedimiento difiere del flujo solicitado de crear un Pull Request independiente por cada feature hacia develop.

## Pruebas funcionales

Durante el desarrollo se realizaron pruebas manuales de:

- Inicio y cierre de sesión.
- Consulta, creación, edición y eliminación de registros.
- Búsquedas y filtros de productos.
- Validación de formularios.
- Restricciones de eliminación de categorías.
- Visualización de imágenes.
- Navegación entre módulos.
- Adaptación básica a dispositivos móviles.

El proyecto corresponde a un entorno académico de desarrollo y no se presenta como una aplicación lista para producción.
