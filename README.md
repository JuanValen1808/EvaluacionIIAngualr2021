# Sistema Web "La Ruta del Sabor" - Backend API REST

Este proyecto corresponde al desarrollo modular del backend para la plataforma web **"La Ruta del Sabor"**, desarrollado como parte de la Actividad Evaluada N° 2 (Certamen 2026) para la Facultad de Ingeniería y Negocios de la Universidad Adventista de Chile (UNACH).

---

## 1. Justificación
El desarrollo de esta API REST surge de la necesidad de resolver una problemática común en la gestión gastronómica: la centralización, organización y exposición eficiente de la información de los restaurantes y sus respectivas ofertas culinarias. 

Tradicionalmente, mantener sincronizados los menús, categorías y datos de contacto de múltiples sucursales de forma estática es ineficiente. Este proyecto se justifica en la necesidad de implementar una arquitectura moderna cliente-servidor, donde el backend actúe como una fuente única de verdad, garantizando la integridad de los datos mediante una base de datos relacional (MySQL) y exponiendo endpoints seguros, rápidos y estandarizados en formato JSON para que cualquier aplicación frontend (como Angular 17+) pueda consumirlos en tiempo real.

## 2. Objetivos y Funcionalidades
El propósito principal de este backend es proveer una interfaz de programación de aplicaciones (API) completamente operativa para:
**Gestionar Restaurantes:** Permitir al sistema listar de forma global o detallada la información de los locales disponibles (nombre, dirección, descripción, teléfono).
**Vincular Menús y Platos:** Asociar de manera relacional cada plato a un restaurante específico y a una categoría gastronómica concreta.
**Optimizar la Consulta de Datos:** Proveer filtros eficientes (como obtener únicamente los platos pertenecientes a un ID de restaurante) para reducir la carga de transferencia de datos en la red.
**Asegurar la Persistencia:** Mantener un almacenamiento robusto de la información a través de MySQL, evitando la pérdida de datos y soportando transacciones concurrentes mediante un Pool de conexiones.

## 3. Estructura y Tecnologías

### Arquitectura y Estructura del Proyecto
El backend utiliza un patrón arquitectónico modular que separa estrictamente las responsabilidades en carpetas independientes, facilitando el mantenimiento y la escalabilidad del código:

```text
backend/
├── controllers/
│   ├── platosController.js        # Lógica de negocio para las consultas de platos
│   └── restaurantesController.js  # Lógica de negocio para las consultas de restaurantes
├── database/
│   └── db.js                      # Configuración del Pool de conexiones a MySQL
├── routes/
│   ├── platosRoutes.js            # Definición de endpoints de platos
│   └── restaurantesRoutes.js      # Definición de endpoints de restaurantes
├── index.js                       # Punto de entrada de la aplicación Express
├── package.json                   # Dependencias y scripts del proyecto
└── README.md                      # Documentación del sistema