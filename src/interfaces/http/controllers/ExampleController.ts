import { Request, Response, Router } from 'express';
import { CreateExampleUseCase } from '../../../application/use-cases/CreateExampleUseCase';
import { GetExampleUseCase } from '../../../application/use-cases/GetExampleUseCase';
import { GetAllExamplesUseCase } from '../../../application/use-cases/GetAllExamplesUseCase';
import { UpdateExampleUseCase } from '../../../application/use-cases/UpdateExampleUseCase';
import { DeleteExampleUseCase } from '../../../application/use-cases/DeleteExampleUseCase';

/**
 * Adaptador de entrada (Input Adapter) que maneja las peticiones HTTP para Examples.
 * 
 * **Arquitectura**: Input Adapter (Controlador HTTP)
 * 
 * Esta clase actúa como adaptador entre el protocolo HTTP y los casos de uso de la aplicación.
 * Se encarga de:
 * - Recibir peticiones HTTP (GET, POST, PUT, DELETE)
 * - Validar y transformar los datos de entrada
 * - Invocar los casos de uso correspondientes
 * - Formatear las respuestas HTTP
 * - Manejar errores y códigos de estado HTTP
 * 
 * **Flujo típico:**
 * 1. Recibe petición HTTP
 * 2. Valida datos de entrada
 * 3. Convierte a DTO de caso de uso
 * 4. Ejecuta caso de uso
 * 5. Convierte respuesta a formato HTTP
 * 6. Envía respuesta al cliente
 * 
 * @example
 * ```typescript
 * const controller = new ExampleController(
 *   createUseCase,
 *   getUseCase,
 *   getAllUseCase,
 *   updateUseCase,
 *   deleteUseCase
 * );
 * 
 * // En las rutas:
 * app.post('/examples', controller.create.bind(controller));
 * app.get('/examples/:id', controller.getById.bind(controller));
 * ```
 */
export class ExampleController {
  /** Router de Express para manejar las rutas HTTP */
  public router: Router;

  /**
   * Crea una nueva instancia del controlador de Examples.
   * 
   * @param {CreateExampleUseCase} createExampleUseCase - Caso de uso para crear Examples
   * @param {GetExampleUseCase} getExampleUseCase - Caso de uso para obtener un Example
   * @param {GetAllExamplesUseCase} getAllExamplesUseCase - Caso de uso para obtener todos los Examples
   * @param {UpdateExampleUseCase} updateExampleUseCase - Caso de uso para actualizar Examples
   * @param {DeleteExampleUseCase} deleteExampleUseCase - Caso de uso para eliminar Examples
   */
  constructor(
    private createExampleUseCase: CreateExampleUseCase,
    private getExampleUseCase: GetExampleUseCase,
    private getAllExamplesUseCase: GetAllExamplesUseCase,
    private updateExampleUseCase: UpdateExampleUseCase,
    private deleteExampleUseCase: DeleteExampleUseCase
  ) {
    this.router = Router();
    this.setupRoutes();
  }

  /**
   * Configura las rutas HTTP para el recurso Example.
   * Define los endpoints RESTful y los conecta con los métodos del controlador.
   * 
   * **Endpoints configurados:**
   * - POST / - Crear un nuevo Example
   * - GET / - Obtener todos los Examples
   * - GET /:id - Obtener un Example por ID
   * - PUT /:id - Actualizar un Example
   * - DELETE /:id - Eliminar un Example
   */
  private setupRoutes(): void {
    this.router.post('/', this.createExample.bind(this));
    this.router.get('/', this.getAllExamples.bind(this));
    this.router.get('/:id', this.getExample.bind(this));
    this.router.put('/:id', this.updateExample.bind(this));
    this.router.delete('/:id', this.deleteExample.bind(this));
  }

  private async createExample(req: Request, res: Response): Promise<void> {
    try {
      const { name, description } = req.body;
      const result = await this.createExampleUseCase.execute({ name, description });
      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Bad request' });
    }
  }

  private async getExample(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const result = await this.getExampleUseCase.execute(id);
      res.status(200).json(result);
    } catch (error) {
      if (error instanceof Error && error.message === 'Example not found') {
        res.status(404).json({ error: 'Example not found' });
      } else {
        res.status(400).json({ error: error instanceof Error ? error.message : 'Bad request' });
      }
    }
  }

  private async getAllExamples(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.getAllExamplesUseCase.execute();
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  private async updateExample(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { name, description } = req.body;
      const result = await this.updateExampleUseCase.execute({ id, name, description });
      res.status(200).json(result);
    } catch (error) {
      if (error instanceof Error && error.message === 'Example not found') {
        res.status(404).json({ error: 'Example not found' });
      } else {
        res.status(400).json({ error: error instanceof Error ? error.message : 'Bad request' });
      }
    }
  }

  private async deleteExample(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const result = await this.deleteExampleUseCase.execute(id);
      res.status(200).json(result);
    } catch (error) {
      if (error instanceof Error && error.message === 'Example not found') {
        res.status(404).json({ error: 'Example not found' });
      } else {
        res.status(400).json({ error: error instanceof Error ? error.message : 'Bad request' });
      }
    }
  }
} 