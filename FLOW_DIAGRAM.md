# 🔄 Flujo de Datos en Clean Architecture

## 📊 Diagrama General del Flujo

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              EXTERNAL WORLD                                 │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐  │
│  │   HTTP      │    │   CLI       │    │   gRPC      │    │  WebSocket  │  │
│  │  Request    │    │  Commands   │    │   Calls     │    │   Events    │  │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              INTERFACES LAYER                              │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                    ADAPTERS (INPUT)                                │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │   │
│  │  │   HTTP      │  │   CLI       │  │   gRPC      │  │  WebSocket  │ │   │
│  │  │ Controllers │  │  Commands   │  │ Controllers │  │ Controllers │ │   │
│  │  │   Routes    │  │   Parser    │  │   Handlers  │  │   Handlers  │ │   │
│  │  │ Middlewares │  │   Validator │  │   Mappers   │  │   Mappers   │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘ │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            APPLICATION LAYER                               │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                      USE CASES                                      │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │   │
│  │  │   Create    │  │    Read     │  │   Update    │  │   Delete    │ │   │
│  │  │  Example    │  │   Example   │  │   Example   │  │   Example   │ │   │
│  │  │  Use Case   │  │  Use Case   │  │  Use Case   │  │  Use Case   │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘ │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              DOMAIN LAYER                                  │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                    CORE BUSINESS LOGIC                              │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │   │
│  │  │  Entities   │  │ Repositories│  │   Services  │  │ Value Objects│ │   │
│  │  │   Example   │  │   Interface │  │   Domain    │  │   ExampleId  │ │   │
│  │  │   Order     │  │   IExample  │  │   Service   │  │ ExampleName  │ │   │
│  │  │   User      │  │   IOrder    │  │   IExample  │  │ Description  │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘ │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           INFRASTRUCTURE LAYER                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                    ADAPTERS (OUTPUT)                               │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │   │
│  │  │  Database   │  │   External  │  │   File      │  │   Cache     │ │   │
│  │  │ Repositories│  │    APIs     │  │   System    │  │   Redis     │ │   │
│  │  │   MongoDB   │  │   Payment   │  │   Storage   │  │   Memory    │ │   │
│  │  │ PostgreSQL  │  │   Email     │  │   Logs      │  │   Session   │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘ │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              EXTERNAL WORLD                                 │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐  │
│  │  Database   │    │   External  │    │   File      │    │   Cache     │  │
│  │   MongoDB   │    │    APIs     │    │   System    │    │   Redis     │  │
│  │ PostgreSQL  │    │   Payment   │    │   Storage   │    │   Memory    │  │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 🔄 Flujo Detallado - Ejemplo: Crear un Example

### **Paso 1: HTTP Request llega**
```
POST /api/examples
Content-Type: application/json

{
  "name": "Mi Example",
  "description": "Descripción del example"
}
```

### **Paso 2: Interface Layer (HTTP Controller)**
```typescript
// interfaces/http/controllers/ExampleController.ts
private async createExample(req: Request, res: Response): Promise<void> {
  try {
    // 1. Extrae datos del HTTP request
    const { name, description } = req.body;
    
    // 2. Llama al caso de uso
    const result = await this.createExampleUseCase.execute({ 
      name, 
      description 
    });
    
    // 3. Convierte respuesta a HTTP
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}
```

### **Paso 3: Application Layer (Use Case)**
```typescript
// application/use-cases/CreateExampleUseCase.ts
async execute(request: CreateExampleRequest): Promise<CreateExampleResponse> {
  // 1. Valida entrada
  if (!request.name || request.name.trim().length === 0) {
    throw new Error('Name is required');
  }

  // 2. Valida con servicio de dominio
  if (!this.exampleService.validateExampleName(request.name)) {
    throw new Error('Invalid name format');
  }

  // 3. Verifica unicidad
  const isUnique = await this.exampleService.isExampleNameUnique(request.name);
  if (!isUnique) {
    throw new Error('Example with this name already exists');
  }

  // 4. Crea entidad de dominio
  const example = Example.create(request.name, request.description || '');

  // 5. Guarda usando repositorio
  const savedExample = await this.exampleRepository.save(example);

  // 6. Retorna respuesta
  return {
    id: savedExample.id.value,
    name: savedExample.name.value,
    description: savedExample.description.value,
    createdAt: savedExample.createdAt,
    updatedAt: savedExample.updatedAt
  };
}
```

### **Paso 4: Domain Layer (Entity)**
```typescript
// domain/entities/Example.ts
static create(name: string, description: string = ''): Example {
  const now = new Date();
  return new Example(
    ExampleId.generate(),        // Genera ID único
    new ExampleName(name),       // Valida nombre
    new ExampleDescription(description), // Valida descripción
    now,                        // Timestamp creación
    now                         // Timestamp actualización
  );
}
```

### **Paso 5: Infrastructure Layer (Repository)**
```typescript
// infrastructure/database/mongo/ExampleRepository.ts
async save(example: Example): Promise<Example> {
  // 1. Convierte entidad a documento de MongoDB
  const document = new ExampleModel({
    _id: example.id.value,
    name: example.name.value,
    description: example.description.value,
    createdAt: example.createdAt,
    updatedAt: example.updatedAt
  });

  // 2. Guarda en MongoDB
  const saved = await document.save();
  
  // 3. Convierte documento de vuelta a entidad
  return this.mapToDomain(saved);
}
```

### **Paso 6: External World (Database)**
```
MongoDB Collection: examples
{
  "_id": "example_1234567890_abc123",
  "name": "Mi Example",
  "description": "Descripción del example",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## 🔄 Flujo de Respuesta (Vuelta)

### **Paso 7: Infrastructure → Domain**
```typescript
private mapToDomain(document: ExampleDocument): Example {
  return new Example(
    new ExampleId(document._id.toString()),
    new ExampleName(document.name),
    new ExampleDescription(document.description),
    document.createdAt,
    document.updatedAt
  );
}
```

### **Paso 8: Domain → Application**
```typescript
// El caso de uso recibe la entidad y la convierte a DTO
return {
  id: savedExample.id.value,
  name: savedExample.name.value,
  description: savedExample.description.value,
  createdAt: savedExample.createdAt,
  updatedAt: savedExample.updatedAt
};
```

### **Paso 9: Application → Interface**
```typescript
// El controlador recibe el DTO y lo envía como JSON
res.status(201).json(result);
```

### **Paso 10: Interface → External World**
```json
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": "example_1234567890_abc123",
  "name": "Mi Example",
  "description": "Descripción del example",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## 🎯 **Principios Clave del Flujo**

### **1. Dirección de Dependencias**
```
Interfaces → Application → Domain ← Infrastructure
```

### **2. Separación de Responsabilidades**
- **Interfaces**: Convierte formatos externos ↔ internos
- **Application**: Orquesta la lógica de negocio
- **Domain**: Contiene las reglas de negocio puras
- **Infrastructure**: Implementa detalles técnicos

### **3. Inversión de Control**
- El dominio define interfaces
- La infraestructura implementa esas interfaces
- La aplicación depende de abstracciones, no de implementaciones

### **4. Transformación de Datos**
```
HTTP JSON → DTO → Entity → Database Document
Database Document → Entity → DTO → HTTP JSON
```

## 🔍 **Ventajas de este Flujo**

1. **Testabilidad**: Cada capa puede ser testeada independientemente
2. **Flexibilidad**: Fácil cambiar tecnologías sin afectar el dominio
3. **Mantenibilidad**: Cambios en una capa no afectan otras
4. **Escalabilidad**: Fácil agregar nuevas funcionalidades
5. **Claridad**: Cada paso tiene una responsabilidad específica

## 📊 **Diagrama de Secuencia**

```
Client          Controller        UseCase         Entity          Repository      Database
  │                 │                │               │                │               │
  │ POST /examples  │                │               │                │               │
  │─────────────────>│                │               │                │               │
  │                 │                │               │                │               │
  │                 │ execute()      │               │                │               │
  │                 │────────────────>│               │                │               │
  │                 │                │               │                │               │
  │                 │                │ create()      │                │               │
  │                 │                │──────────────>│                │               │
  │                 │                │                │               │               │
  │                 │                │ save()        │                │               │
  │                 │                │────────────────────────────────>│               │
  │                 │                │                │               │               │
  │                 │                │                │               │ INSERT        │
  │                 │                │                │               │──────────────>│
  │                 │                │                │               │               │
  │                 │                │                │               │ Document      │
  │                 │                │                │               │<──────────────│
  │                 │                │                │               │               │
  │                 │                │                │               │ Entity        │
  │                 │                │                │<──────────────│               │
  │                 │                │               │                │               │
  │                 │                │ DTO            │               │               │
  │                 │                │<───────────────│               │               │
  │                 │                │               │                │               │
  │                 │ JSON Response  │               │                │               │
  │                 │<───────────────│               │                │               │
  │                 │                │               │                │               │
  │ 201 Created     │                │               │                │               │
  │<─────────────────│                │               │                │               │
```

Este flujo garantiza que cada capa tenga una responsabilidad específica y que las dependencias fluyan en la dirección correcta, manteniendo el dominio como el núcleo independiente del sistema. 