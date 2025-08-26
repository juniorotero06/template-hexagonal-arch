# 🎭 Simulación Completa: Crear un Nuevo Example

## 📋 Escenario
Un usuario quiere crear un nuevo "Example" con nombre "Mi Primer Example" y descripción "Este es mi primer example en el sistema".

---

## 🚀 **FASE 1: Usuario Envía la Petición**

### **1.1 Usuario en Postman/Insomnia/curl**
```bash
curl -X POST http://localhost:3000/api/examples \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mi Primer Example",
    "description": "Este es mi primer example en el sistema"
  }'
```

### **1.2 Petición HTTP que llega al servidor**
```
POST /api/examples HTTP/1.1
Host: localhost:3000
Content-Type: application/json
Content-Length: 89

{
  "name": "Mi Primer Example",
  "description": "Este es mi primer example en el sistema"
}
```

---

## 🔧 **FASE 2: Middleware y Routing**

### **2.1 Express.js recibe la petición**
```typescript
// El servidor Express recibe la petición en el puerto 3000
// Middleware de seguridad se ejecuta:
// - Helmet: Headers de seguridad
// - Rate Limiting: Verifica límites de peticiones
// - CORS: Verifica origen de la petición
// - Body Parser: Convierte JSON a objeto JavaScript
```

### **2.2 Routing encuentra la ruta**
```typescript
// Server.ts - setupRoutes()
this.app.use('/api/examples', exampleController.router);

// ExampleController.ts - setupRoutes()
this.router.post('/', this.createExample.bind(this));
// ✅ Ruta encontrada: POST /api/examples → createExample()
```

---

## 🎮 **FASE 3: Controller (Interface Layer)**

### **3.1 Controller recibe la petición**
```typescript
// interfaces/http/controllers/ExampleController.ts
private async createExample(req: Request, res: Response): Promise<void> {
  try {
    // 1. Extrae datos del body de la petición
    const { name, description } = req.body;
    
    console.log('📥 Controller recibió:', { name, description });
    // Output: 📥 Controller recibió: { 
    //   name: "Mi Primer Example", 
    //   description: "Este es mi primer example en el sistema" 
    // }
    
    // 2. Llama al caso de uso
    const result = await this.createExampleUseCase.execute({ 
      name, 
      description 
    });
    
    // 3. Envía respuesta HTTP
    res.status(201).json(result);
    
  } catch (error) {
    console.error('❌ Error en controller:', error.message);
    res.status(400).json({ error: error.message });
  }
}
```

---

## 🧠 **FASE 4: Use Case (Application Layer)**

### **4.1 Use Case inicia ejecución**
```typescript
// application/use-cases/CreateExampleUseCase.ts
async execute(request: CreateExampleRequest): Promise<CreateExampleResponse> {
  console.log('🎯 Use Case iniciando con:', request);
  
  // 1. VALIDACIÓN DE ENTRADA
  if (!request.name || request.name.trim().length === 0) {
    throw new Error('Name is required');
  }
  console.log('✅ Validación de entrada pasada');

  // 2. VALIDACIÓN CON SERVICIO DE DOMINIO
  if (!this.exampleService.validateExampleName(request.name)) {
    throw new Error('Invalid name format');
  }
  console.log('✅ Validación de formato de nombre pasada');

  // 3. VERIFICACIÓN DE UNICIDAD
  const isUnique = await this.exampleService.isExampleNameUnique(request.name);
  if (!isUnique) {
    throw new Error('Example with this name already exists');
  }
  console.log('✅ Verificación de unicidad pasada');

  // 4. CREACIÓN DE ENTIDAD DE DOMINIO
  const example = Example.create(request.name, request.description || '');
  console.log('✅ Entidad de dominio creada:', example.id.value);

  // 5. PERSISTENCIA
  const savedExample = await this.exampleRepository.save(example);
  console.log('✅ Example guardado en base de datos');

  // 6. TRANSFORMACIÓN A DTO
  const response = {
    id: savedExample.id.value,
    name: savedExample.name.value,
    description: savedExample.description.value,
    createdAt: savedExample.createdAt,
    updatedAt: savedExample.updatedAt
  };
  
  console.log('✅ DTO creado:', response);
  return response;
}
```

---

## 🏛️ **FASE 5: Domain Layer (Entidades y Value Objects)**

### **5.1 Creación de Value Objects**
```typescript
// domain/entities/Example.ts
static create(name: string, description: string = ''): Example {
  console.log('🏗️ Creando Example con:', { name, description });
  
  const now = new Date();
  
  // Creación de Value Objects con validación
  const id = ExampleId.generate();
  console.log('🆔 ID generado:', id.value);
  
  const exampleName = new ExampleName(name);
  console.log('📝 Nombre validado:', exampleName.value);
  
  const exampleDescription = new ExampleDescription(description);
  console.log('📄 Descripción validada:', exampleDescription.value);
  
  const example = new Example(
    id,
    exampleName,
    exampleDescription,
    now,
    now
  );
  
  console.log('✅ Example creado exitosamente');
  return example;
}
```

### **5.2 Validaciones de Value Objects**
```typescript
// ExampleId.generate()
// Output: 🆔 ID generado: example_1705312200000_abc123def

// new ExampleName("Mi Primer Example")
// Output: 📝 Nombre validado: Mi Primer Example
// ✅ Validación: 2-100 caracteres, alfanumérico con espacios

// new ExampleDescription("Este es mi primer example en el sistema")
// Output: 📄 Descripción validada: Este es mi primer example en el sistema
// ✅ Validación: máximo 500 caracteres
```

---

## 🔧 **FASE 6: Infrastructure Layer (Repository)**

### **6.1 Repository recibe la entidad**
```typescript
// infrastructure/database/mongo/ExampleRepository.ts
async save(example: Example): Promise<Example> {
  console.log('💾 Repository guardando Example:', example.id.value);
  
  // 1. CONVERSIÓN A DOCUMENTO DE MONGO
  const document = new ExampleModel({
    _id: example.id.value,
    name: example.name.value,
    description: example.description.value,
    createdAt: example.createdAt,
    updatedAt: example.updatedAt
  });
  
  console.log('📄 Documento MongoDB creado:', {
    _id: document._id,
    name: document.name,
    description: document.description
  });

  // 2. PERSISTENCIA EN MONGO
  const saved = await document.save();
  console.log('✅ Documento guardado en MongoDB con ID:', saved._id);

  // 3. CONVERSIÓN DE VUELTA A ENTIDAD
  const domainEntity = this.mapToDomain(saved);
  console.log('🔄 Entidad de dominio reconstruida');
  
  return domainEntity;
}
```

---

## 🗄️ **FASE 7: Base de Datos (MongoDB)**

### **7.1 Operación en MongoDB**
```javascript
// MongoDB ejecuta la operación INSERT
db.examples.insertOne({
  "_id": "example_1705312200000_abc123def",
  "name": "Mi Primer Example",
  "description": "Este es mi primer example en el sistema",
  "createdAt": ISODate("2024-01-15T10:30:00.000Z"),
  "updatedAt": ISODate("2024-01-15T10:30:00.000Z")
})

// Resultado de MongoDB:
{
  "acknowledged": true,
  "insertedId": "example_1705312200000_abc123def"
}
```

---

## 🔄 **FASE 8: Flujo de Respuesta (Vuelta)**

### **8.1 Repository → Domain**
```typescript
// Repository convierte documento a entidad
private mapToDomain(document: ExampleDocument): Example {
  console.log('🔄 Mapeando documento a entidad de dominio');
  
  return new Example(
    new ExampleId(document._id.toString()),
    new ExampleName(document.name),
    new ExampleDescription(document.description),
    document.createdAt,
    document.updatedAt
  );
}
```

### **8.2 Domain → Application**
```typescript
// Use Case recibe la entidad y crea DTO
const response = {
  id: savedExample.id.value,           // "example_1705312200000_abc123def"
  name: savedExample.name.value,       // "Mi Primer Example"
  description: savedExample.description.value, // "Este es mi primer example en el sistema"
  createdAt: savedExample.createdAt,   // 2024-01-15T10:30:00.000Z
  updatedAt: savedExample.updatedAt    // 2024-01-15T10:30:00.000Z
};

console.log('📤 DTO enviado al controller:', response);
```

### **8.3 Application → Interface**
```typescript
// Controller recibe el DTO y envía respuesta HTTP
res.status(201).json(result);
console.log('📡 Respuesta HTTP enviada al cliente');
```

---

## 📤 **FASE 9: Respuesta HTTP al Usuario**

### **9.1 Respuesta HTTP**
```
HTTP/1.1 201 Created
Content-Type: application/json
Date: Mon, 15 Jan 2024 10:30:00 GMT
Content-Length: 245

{
  "id": "example_1705312200000_abc123def",
  "name": "Mi Primer Example",
  "description": "Este es mi primer example en el sistema",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### **9.2 Usuario recibe la respuesta**
```bash
# El usuario ve en su cliente (Postman/curl):
{
  "id": "example_1705312200000_abc123def",
  "name": "Mi Primer Example",
  "description": "Este es mi primer example en el sistema",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

## 📊 **Logs Completos del Servidor**

```
🚀 Server running on port 3000
✅ Database connected successfully

📥 Controller recibió: { 
  name: "Mi Primer Example", 
  description: "Este es mi primer example en el sistema" 
}

🎯 Use Case iniciando con: { 
  name: "Mi Primer Example", 
  description: "Este es mi primer example en el sistema" 
}

✅ Validación de entrada pasada
✅ Validación de formato de nombre pasada
✅ Verificación de unicidad pasada

🏗️ Creando Example con: { 
  name: "Mi Primer Example", 
  description: "Este es mi primer example en el sistema" 
}

🆔 ID generado: example_1705312200000_abc123def
📝 Nombre validado: Mi Primer Example
📄 Descripción validada: Este es mi primer example en el sistema
✅ Example creado exitosamente

💾 Repository guardando Example: example_1705312200000_abc123def

📄 Documento MongoDB creado: {
  _id: "example_1705312200000_abc123def",
  name: "Mi Primer Example",
  description: "Este es mi primer example en el sistema"
}

✅ Documento guardado en MongoDB con ID: example_1705312200000_abc123def
🔄 Entidad de dominio reconstruida
✅ Example guardado en base de datos

📤 DTO enviado al controller: {
  id: "example_1705312200000_abc123def",
  name: "Mi Primer Example",
  description: "Este es mi primer example en el sistema",
  createdAt: "2024-01-15T10:30:00.000Z",
  updatedAt: "2024-01-15T10:30:00.000Z"
}

📡 Respuesta HTTP enviada al cliente
```

---

## 🎯 **Resumen del Flujo Completo**

### **Tiempo Total Estimado: ~50-100ms**

1. **0-5ms**: Usuario envía petición HTTP
2. **5-10ms**: Middleware y routing
3. **10-15ms**: Controller extrae datos
4. **15-25ms**: Use Case valida y procesa
5. **25-30ms**: Domain crea entidad
6. **30-40ms**: Repository convierte y guarda
7. **40-45ms**: MongoDB persiste datos
8. **45-50ms**: Flujo de respuesta (Repository → Domain → Application → Interface)
9. **50-55ms**: Respuesta HTTP al usuario

### **Transformaciones de Datos:**
```
HTTP JSON → DTO → Entity → MongoDB Document
MongoDB Document → Entity → DTO → HTTP JSON
```

### **Validaciones Realizadas:**
- ✅ Nombre requerido y no vacío
- ✅ Formato de nombre válido (alfanumérico, 2-100 caracteres)
- ✅ Nombre único en el sistema
- ✅ Descripción opcional (máx 500 caracteres)
- ✅ ID único generado automáticamente
- ✅ Timestamps de creación y actualización

### **Beneficios del Flujo:**
- 🔒 **Seguridad**: Validaciones en múltiples capas
- 🧪 **Testabilidad**: Cada paso puede ser testeado independientemente
- 🔄 **Flexibilidad**: Fácil cambiar base de datos o framework
- 📊 **Trazabilidad**: Logs detallados en cada paso
- 🎯 **Separación**: Cada capa tiene responsabilidad específica

¡Este es el flujo completo de una petición en Clean Architecture! 