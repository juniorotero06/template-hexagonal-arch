# Template Clean Architecture

Template base con Clean Architecture/Arquitectura Hexagonal usando TypeScript y Express.js.

## 📚 Documentación JSDoc

Este template incluye **documentación JSDoc completa** en todos los archivos para facilitar el entendimiento de la arquitectura y el propósito de cada componente.

### 🏷️ Tipos de Documentación Incluidos:

- **🏛️ Entidades de Dominio**: Documentación de Value Objects y entidades principales
- **🔌 Puertos (Ports)**: Interfaces con documentación de contratos y responsabilidades
- **⚙️ Casos de Uso**: Documentación de lógica de negocio y flujos de ejecución
- **🔧 Adaptadores (Adapters)**: Documentación de implementaciones específicas
- **🌐 Controladores**: Documentación de endpoints HTTP y manejo de requests
- **🚀 Servidor**: Documentación de configuración y bootstrap de la aplicación

### 📖 Ejemplo de Documentación:

```typescript
/**
 * Puerto de salida (Output Port) que define el contrato para la persistencia de Examples.
 * 
 * **Arquitectura**: Output Port (Interfaz de Repositorio)
 * 
 * Esta interfaz define las operaciones que cualquier implementación de repositorio
 * debe proporcionar, independientemente de la tecnología de base de datos utilizada.
 * 
 * @example
 * ```typescript
 * // Implementación con MongoDB
 * class MongoExampleRepository implements IExampleRepository { ... }
 * 
 * // Implementación con PostgreSQL
 * class PostgresExampleRepository implements IExampleRepository { ... }
 * ```
 */
export interface IExampleRepository {
  /**
   * Guarda un nuevo Example en la base de datos.
   * 
   * @param {Example} example - La entidad Example a guardar
   * @returns {Promise<Example>} El Example guardado con datos actualizados
   * @throws {Error} Si hay un error en la persistencia
   */
  save(example: Example): Promise<Example>;
}
```

### 🎯 Beneficios de la Documentación:

- **📖 Claridad**: Cada función y clase tiene su propósito documentado
- **🏗️ Arquitectura**: Se indica claramente si es un Port o Adapter
- **🔍 Ejemplos**: Incluye ejemplos de uso para facilitar el entendimiento
- **🔄 Mantenimiento**: Facilita el mantenimiento y evolución del código
- **👥 Colaboración**: Mejora la comunicación entre desarrolladores

## 🏗️ Estructura del Proyecto

```
src/
├── application/          # Casos de uso (use cases)
│   └── use-cases/
│       ├── CreateExampleUseCase.ts
│       ├── GetExampleUseCase.ts
│       ├── GetAllExamplesUseCase.ts
│       ├── UpdateExampleUseCase.ts
│       └── DeleteExampleUseCase.ts
├── domain/              # Entidades, agregados, value objects, interfaces
│   ├── entities/
│   │   └── Example.ts
│   ├── repositories/
│   │   └── IExampleRepository.ts
│   └── services/
│       └── IExampleService.ts
├── infrastructure/      # Adaptadores externos (DB, HTTP)
│   ├── database/
│   │   ├── DatabaseFactory.ts
│   │   ├── DatabaseType.ts
│   │   ├── mongo/
│   │   │   ├── MongoDBConnection.ts
│   │   │   └── ExampleRepository.ts
│   │   └── postgres/
│   │       ├── PostgreSQLConnection.ts
│   │       └── ExampleRepository.ts
│   ├── repositories/
│   │   └── RepositoryFactory.ts
│   └── services/
│       └── ExampleService.ts
├── interfaces/          # Controladores, routers, entrada y salida
│   └── http/
│       ├── Server.ts
│       └── controllers/
│           └── ExampleController.ts
└── index.ts            # Punto de entrada de la app
```

## ✨ Características

- **Clean Architecture**: Separación clara de responsabilidades
- **Arquitectura Hexagonal**: Independencia de frameworks externos
- **TypeScript**: Tipado estático y mejor DX
- **Express.js**: Framework web ligero y flexible
- **Múltiples Bases de Datos**: Soporte para MongoDB y PostgreSQL
- **Value Objects**: Validación de dominio robusta
- **Inyección de Dependencias**: Fácil testing y mantenimiento
- **Seguridad**: Helmet, rate limiting, CORS
- **Error Handling**: Manejo centralizado de errores

## 🚀 Instalación

1. **Clonar el template**:
```bash
git clone <repository-url>
cd template
```

2. **Instalar dependencias**:
```bash
npm install
```

3. **Configurar variables de entorno**:
```bash
cp env.example .env
```

4. **Configurar base de datos**:

### MongoDB
```bash
# Instalar MongoDB localmente o usar Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### PostgreSQL
```bash
# Instalar PostgreSQL localmente o usar Docker
docker run -d -p 5432:5432 --name postgres \
  -e POSTGRES_DB=template \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  postgres:latest
```

5. **Ejecutar en desarrollo**:
```bash
npm run dev
```

## 🔧 Configuración

### Variables de Entorno

| Variable | Descripción | Valor por Defecto |
|----------|-------------|-------------------|
| `PORT` | Puerto del servidor | `3000` |
| `NODE_ENV` | Entorno de ejecución | `development` |
| `DATABASE_TYPE` | Tipo de base de datos | `mongo` |
| `MONGODB_URI` | URI de conexión MongoDB | `mongodb://localhost:27017/template` |
| `POSTGRES_HOST` | Host de PostgreSQL | `localhost` |
| `POSTGRES_PORT` | Puerto de PostgreSQL | `5432` |
| `POSTGRES_DB` | Base de datos PostgreSQL | `template` |
| `POSTGRES_USER` | Usuario PostgreSQL | `postgres` |
| `POSTGRES_PASSWORD` | Contraseña PostgreSQL | `password` |

### Cambiar Base de Datos

Para cambiar entre MongoDB y PostgreSQL, modifica la variable `DATABASE_TYPE` en el archivo `.env`:

```bash
# Para MongoDB
DATABASE_TYPE=mongo

# Para PostgreSQL
DATABASE_TYPE=postgres
```

## 📡 API Endpoints

### Examples

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/api/examples` | Crear un nuevo example |
| `GET` | `/api/examples` | Obtener todos los examples |
| `GET` | `/api/examples/:id` | Obtener un example por ID |
| `PUT` | `/api/examples/:id` | Actualizar un example |
| `DELETE` | `/api/examples/:id` | Eliminar un example |

### Health Check

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/health` | Verificar estado del servidor |

## 📝 Ejemplos de Uso

### Crear un Example

```bash
curl -X POST http://localhost:3000/api/examples \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mi Example",
    "description": "Descripción del example"
  }'
```

### Obtener todos los Examples

```bash
curl http://localhost:3000/api/examples
```

### Obtener un Example por ID

```bash
curl http://localhost:3000/api/examples/{id}
```

### Actualizar un Example

```bash
curl -X PUT http://localhost:3000/api/examples/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Example Actualizado",
    "description": "Nueva descripción"
  }'
```

### Eliminar un Example

```bash
curl -X DELETE http://localhost:3000/api/examples/{id}
```

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Ejecutar tests en modo watch
npm run test:watch
```

## 📦 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Ejecutar en modo desarrollo |
| `npm run build` | Compilar TypeScript |
| `npm start` | Ejecutar en producción |
| `npm test` | Ejecutar tests |
| `npm run test:watch` | Ejecutar tests en modo watch |
| `npm run lint` | Ejecutar linter |
| `npm run lint:fix` | Corregir errores de linting |

## 🏛️ Principios de Clean Architecture

### 1. **Independencia de Frameworks**
- El dominio no depende de Express, MongoDB, etc.
- Las dependencias apuntan hacia adentro

### 2. **Testabilidad**
- Cada capa puede ser testeada independientemente
- Fácil mock de dependencias

### 3. **Independencia de UI**
- La lógica de negocio no depende de la interfaz
- Fácil cambio de framework web

### 4. **Independencia de Base de Datos**
- El dominio no conoce detalles de persistencia
- Fácil cambio de base de datos

### 5. **Independencia de Agentes Externos**
- La lógica de negocio no depende de servicios externos
- Interfaces bien definidas

## 🔄 Flujo de Datos

```
HTTP Request → Controller → Use Case → Repository → Database
                ↑           ↑           ↑
              Response ← Domain ← Entity
```

## 🎯 Próximos Pasos

1. **Agregar validación de entrada** con Joi o Zod
2. **Implementar autenticación** con JWT
3. **Agregar logging** con Winston
4. **Implementar cache** con Redis
5. **Agregar documentación** con Swagger
6. **Configurar CI/CD** con GitHub Actions
7. **Agregar Docker** para containerización
8. **Implementar monitoring** con Prometheus

## 📚 Recursos Adicionales

- [Clean Architecture by Uncle Bob](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles. 