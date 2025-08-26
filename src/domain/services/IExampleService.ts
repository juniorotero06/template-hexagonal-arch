import { Example } from '../entities/Example';

/**
 * Puerto de salida (Output Port) que define el contrato para servicios de dominio de Examples.
 * 
 * **Arquitectura**: Output Port (Interfaz de Servicio de Dominio)
 * 
 * Esta interfaz define las operaciones de servicios que encapsulan lógica de negocio
 * que no pertenece directamente a las entidades, como validaciones complejas o
 * reglas de negocio que requieren acceso a repositorios.
 * 
 * @example
 * ```typescript
 * class ExampleService implements IExampleService {
 *   constructor(private repository: IExampleRepository) {}
 *   
 *   async isExampleNameUnique(name: string): Promise<boolean> {
 *     const examples = await this.repository.findByName(name);
 *     return examples.length === 0;
 *   }
 * }
 * ```
 */
export interface IExampleService {
  /**
   * Valida el formato de un nombre de Example.
   * 
   * @param {string} name - El nombre a validar
   * @returns {boolean} true si el nombre tiene un formato válido
   * 
   * @example
   * ```typescript
   * const isValid = service.validateExampleName("Mi Example"); // true
   * const isInvalid = service.validateExampleName(""); // false
   * ```
   */
  validateExampleName(name: string): boolean;

  /**
   * Genera un slug a partir del nombre del Example.
   * 
   * @param {string} name - El nombre del Example
   * @returns {string} El slug generado
   * 
   * @example
   * ```typescript
   * const slug = service.generateExampleSlug("Mi Example"); // "mi-example"
   * ```
   */
  generateExampleSlug(name: string): string;

  /**
   * Verifica si un nombre de Example es único en el sistema.
   * 
   * @param {string} name - El nombre a verificar
   * @returns {Promise<boolean>} true si el nombre es único
   * 
   * @example
   * ```typescript
   * const isUnique = await service.isExampleNameUnique("Mi Example");
   * if (!isUnique) {
   *   throw new Error("El nombre ya existe");
   * }
   * ```
   */
  isExampleNameUnique(name: string): Promise<boolean>;
} 