import { Example, ExampleId } from '../entities/Example';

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

  /**
   * Busca un Example por su ID único.
   * 
   * @param {ExampleId} id - El ID del Example a buscar
   * @returns {Promise<Example | null>} El Example encontrado o null si no existe
   */
  findById(id: ExampleId): Promise<Example | null>;

  /**
   * Obtiene todos los Examples de la base de datos.
   * 
   * @returns {Promise<Example[]>} Array con todos los Examples
   */
  findAll(): Promise<Example[]>;

  /**
   * Actualiza un Example existente en la base de datos.
   * 
   * @param {Example} example - El Example con datos actualizados
   * @returns {Promise<Example>} El Example actualizado
   * @throws {Error} Si el Example no existe
   */
  update(example: Example): Promise<Example>;

  /**
   * Elimina un Example de la base de datos.
   * 
   * @param {ExampleId} id - El ID del Example a eliminar
   * @throws {Error} Si el Example no existe
   */
  delete(id: ExampleId): Promise<void>;

  /**
   * Busca Examples por nombre (búsqueda exacta).
   * 
   * @param {string} name - El nombre a buscar
   * @returns {Promise<Example[]>} Array con Examples que coinciden con el nombre
   */
  findByName(name: string): Promise<Example[]>;
} 