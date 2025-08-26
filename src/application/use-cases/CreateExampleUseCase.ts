import { Example } from '../../domain/entities/Example';
import { IExampleRepository } from '../../domain/repositories/IExampleRepository';
import { IExampleService } from '../../domain/services/IExampleService';

/**
 * DTO de entrada para el caso de uso CreateExample.
 * Define la estructura de datos que se recibe desde el adaptador de entrada.
 * 
 * @example
 * ```typescript
 * const request: CreateExampleRequest = {
 *   name: "Mi Example",
 *   description: "Descripción opcional"
 * };
 * ```
 */
export interface CreateExampleRequest {
  /** Nombre del Example (requerido) */
  name: string;
  /** Descripción del Example (opcional) */
  description?: string;
}

/**
 * DTO de salida para el caso de uso CreateExample.
 * Define la estructura de datos que se devuelve al adaptador de entrada.
 * 
 * @example
 * ```typescript
 * const response: CreateExampleResponse = {
 *   id: "example_123",
 *   name: "Mi Example",
 *   description: "Descripción",
 *   createdAt: new Date(),
 *   updatedAt: new Date()
 * };
 * ```
 */
export interface CreateExampleResponse {
  /** ID único del Example creado */
  id: string;
  /** Nombre del Example */
  name: string;
  /** Descripción del Example */
  description: string;
  /** Fecha de creación */
  createdAt: Date;
  /** Fecha de última actualización */
  updatedAt: Date;
}

/**
 * Caso de uso para crear un nuevo Example.
 * 
 * **Arquitectura**: Puerto de Entrada (Input Port) / Caso de Uso
 * 
 * Este caso de uso orquesta la lógica de negocio para crear un Example:
 * 1. Valida los datos de entrada
 * 2. Verifica reglas de negocio
 * 3. Crea la entidad de dominio
 * 4. Persiste en el repositorio
 * 5. Retorna el resultado
 * 
 * @example
 * ```typescript
 * const useCase = new CreateExampleUseCase(repository, service);
 * const result = await useCase.execute({
 *   name: "Mi Example",
 *   description: "Descripción"
 * });
 * ```
 */
export class CreateExampleUseCase {
  /**
   * Crea una nueva instancia del caso de uso CreateExample.
   * 
   * @param {IExampleRepository} exampleRepository - Puerto de salida para persistencia
   * @param {IExampleService} exampleService - Puerto de salida para servicios de dominio
   */
  constructor(
    private exampleRepository: IExampleRepository,
    private exampleService: IExampleService
  ) {}

  /**
   * Ejecuta el caso de uso para crear un nuevo Example.
   * 
   * **Flujo de ejecución:**
   * 1. Valida que el nombre no esté vacío
   * 2. Valida el formato del nombre usando el servicio de dominio
   * 3. Verifica que el nombre sea único en el sistema
   * 4. Crea la entidad Example con los datos validados
   * 5. Persiste la entidad en el repositorio
   * 6. Retorna el DTO con los datos del Example creado
   * 
   * @param {CreateExampleRequest} request - Datos de entrada para crear el Example
   * @returns {Promise<CreateExampleResponse>} Datos del Example creado
   * @throws {Error} Si la validación falla o el nombre ya existe
   * 
   * @example
   * ```typescript
   * try {
   *   const result = await useCase.execute({
   *     name: "Mi Example",
   *     description: "Descripción"
   *   });
   *   console.log("Example creado:", result.id);
   * } catch (error) {
   *   console.error("Error:", error.message);
   * }
   * ```
   */
  async execute(request: CreateExampleRequest): Promise<CreateExampleResponse> {
    // Validate input
    if (!request.name || request.name.trim().length === 0) {
      throw new Error('Name is required');
    }

    // Validate name format
    if (!this.exampleService.validateExampleName(request.name)) {
      throw new Error('Invalid name format');
    }

    // Check if name is unique
    const isUnique = await this.exampleService.isExampleNameUnique(request.name);
    if (!isUnique) {
      throw new Error('Example with this name already exists');
    }

    // Create example
    const example = Example.create(request.name, request.description || '');

    // Save to repository
    const savedExample = await this.exampleRepository.save(example);

    // Return response
    return {
      id: savedExample.id.value,
      name: savedExample.name.value,
      description: savedExample.description.value,
      createdAt: savedExample.createdAt,
      updatedAt: savedExample.updatedAt
    };
  }
} 