import { v4 as uuidv4 } from 'uuid';

/**
 * Value Object que representa el identificador único de un Example.
 * Garantiza que el ID sea válido y único.
 * 
 * @example
 * ```typescript
 * const id = ExampleId.generate(); // "example_1705312200000_abc123def"
 * const existingId = new ExampleId("example_123"); // Validación
 * ```
 */
export class ExampleId {
  constructor(public readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Example ID cannot be empty');
    }
  }

  /**
   * Genera un nuevo ID único para un Example.
   * Utiliza UUID v4 para garantizar unicidad global.
   * 
   * @returns {ExampleId} Un nuevo identificador único
   * 
   * @example
   * ```typescript
   * const id = ExampleId.generate();
   * console.log(id.value); // "example_1705312200000_abc123def"
   * ```
   */
  static generate(): ExampleId {
    return new ExampleId(uuidv4());
  }
}

/**
 * Value Object que representa el nombre de un Example.
 * Encapsula las reglas de validación para el nombre.
 * 
 * @example
 * ```typescript
 * const name = new ExampleName("Mi Example"); // ✅ Válido
 * const invalidName = new ExampleName(""); // ❌ Error: cannot be empty
 * const longName = new ExampleName("a".repeat(101)); // ❌ Error: too long
 * ```
 */
export class ExampleName {
  /**
   * Crea un nuevo ExampleName con validación.
   * 
   * @param {string} value - El nombre del example
   * @throws {Error} Si el nombre está vacío o excede 100 caracteres
   */
  constructor(public readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Example name cannot be empty');
    }
    if (value.length > 100) {
      throw new Error('Example name cannot exceed 100 characters');
    }
  }
}

/**
 * Value Object que representa la descripción de un Example.
 * Permite descripciones opcionales con límite de caracteres.
 * 
 * @example
 * ```typescript
 * const desc = new ExampleDescription("Mi descripción"); // ✅ Válido
 * const emptyDesc = new ExampleDescription(""); // ✅ Válido (opcional)
 * const longDesc = new ExampleDescription("a".repeat(501)); // ❌ Error: too long
 * ```
 */
export class ExampleDescription {
  /**
   * Crea un nuevo ExampleDescription con validación.
   * 
   * @param {string} value - La descripción del example (opcional)
   * @throws {Error} Si la descripción excede 500 caracteres
   */
  constructor(public readonly value: string) {
    if (value && value.length > 500) {
      throw new Error('Example description cannot exceed 500 characters');
    }
  }
}

/**
 * Entidad principal que representa un Example en el dominio.
 * Esta es la entidad central del negocio que encapsula las reglas de dominio.
 * 
 * **Arquitectura**: Entidad de Dominio (Core Business Logic)
 * 
 * @example
 * ```typescript
 * const example = Example.create("Mi Example", "Descripción");
 * console.log(example.name.value); // "Mi Example"
 * console.log(example.isRecentlyCreated()); // true/false
 * ```
 */
export class Example {
  /**
   * Crea una nueva instancia de Example.
   * 
   * @param {ExampleId} id - Identificador único del example
   * @param {ExampleName} name - Nombre del example
   * @param {ExampleDescription} description - Descripción del example
   * @param {Date} createdAt - Fecha de creación
   * @param {Date} updatedAt - Fecha de última actualización
   */
  constructor(
    public readonly id: ExampleId,
    public readonly name: ExampleName,
    public readonly description: ExampleDescription,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  /**
   * Factory method para crear un nuevo Example.
   * Genera automáticamente el ID y timestamps.
   * 
   * @param {string} name - Nombre del example
   * @param {string} [description=''] - Descripción opcional del example
   * @returns {Example} Una nueva instancia de Example
   * 
   * @example
   * ```typescript
   * const example = Example.create("Mi Example", "Descripción");
   * console.log(example.id.value); // ID generado automáticamente
   * console.log(example.createdAt); // Timestamp actual
   * ```
   */
  static create(name: string, description: string = ''): Example {
    const now = new Date();
    return new Example(
      ExampleId.generate(),
      new ExampleName(name),
      new ExampleDescription(description),
      now,
      now
    );
  }

  /**
   * Crea una nueva instancia de Example con datos actualizados.
   * Mantiene el ID original y fecha de creación, actualiza solo los campos modificados.
   * 
   * @param {string} [name] - Nuevo nombre (opcional)
   * @param {string} [description] - Nueva descripción (opcional)
   * @returns {Example} Nueva instancia con datos actualizados
   * 
   * @example
   * ```typescript
   * const updatedExample = example.update("Nuevo Nombre", "Nueva descripción");
   * console.log(updatedExample.updatedAt); // Timestamp actualizado
   * console.log(updatedExample.createdAt); // Timestamp original
   * ```
   */
  update(name?: string, description?: string): Example {
    const now = new Date();
    return new Example(
      this.id,
      name ? new ExampleName(name) : this.name,
      description !== undefined ? new ExampleDescription(description) : this.description,
      this.createdAt,
      now
    );
  }

  /**
   * Verifica si el Example fue creado en la última hora.
   * Método de lógica de negocio para determinar examples recientes.
   * 
   * @returns {boolean} true si fue creado en la última hora
   * 
   * @example
   * ```typescript
   * if (example.isRecentlyCreated()) {
   *   console.log("Example creado recientemente");
   * }
   * ```
   */
  isRecentlyCreated(): boolean {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    return this.createdAt > oneHourAgo;
  }

  /**
   * Verifica si el Example tiene una descripción.
   * Método de lógica de negocio para validar contenido.
   * 
   * @returns {boolean} true si tiene descripción
   * 
   * @example
   * ```typescript
   * if (example.hasDescription()) {
   *   console.log("Example con descripción:", example.description.value);
   * }
   * ```
   */
  hasDescription(): boolean {
    return this.description.value.length > 0;
  }
} 