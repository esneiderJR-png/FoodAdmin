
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
