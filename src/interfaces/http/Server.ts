import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { ExampleController } from './controllers/ExampleController';
import { RepositoryFactory } from '../infrastructure/repositories/RepositoryFactory';
import { ExampleService } from '../infrastructure/services/ExampleService';
import { CreateExampleUseCase } from '../../application/use-cases/CreateExampleUseCase';
import { GetExampleUseCase } from '../../application/use-cases/GetExampleUseCase';
import { GetAllExamplesUseCase } from '../../application/use-cases/GetAllExamplesUseCase';
import { UpdateExampleUseCase } from '../../application/use-cases/UpdateExampleUseCase';
import { DeleteExampleUseCase } from '../../application/use-cases/DeleteExampleUseCase';

/**
 * Servidor HTTP principal que orquesta toda la aplicación con Clean Architecture.
 * 
 * **Arquitectura**: Punto de entrada de la aplicación (Bootstrap)
 * 
 * Esta clase es responsable de:
 * - Configurar el servidor Express con middleware de seguridad
 * - Establecer conexiones a bases de datos
 * - Crear e inyectar dependencias (Dependency Injection)
 * - Configurar rutas HTTP
 * - Manejar errores globales
 * - Iniciar el servidor HTTP
 * 
 * **Flujo de inicialización:**
 * 1. Configurar middleware (helmet, rate limiting, CORS)
 * 2. Crear repositorios usando el factory
 * 3. Crear servicios de dominio
 * 4. Inicializar casos de uso con dependencias
 * 5. Configurar controladores HTTP
 * 6. Definir rutas de la API
 * 7. Configurar manejadores de errores
 * 
 * **Patrones aplicados:**
 * - Dependency Injection
 * - Factory Pattern
 * - Clean Architecture
 * - Hexagonal Architecture
 * 
 * @example
 * ```typescript
 * const server = new Server();
 * await server.start();
 * console.log("Servidor iniciado en puerto 3000");
 * ```
 */
export class Server {
  /** Instancia de la aplicación Express */
  private app: express.Application;
  /** Puerto en el que se ejecutará el servidor */
  private port: number;

  /**
   * Crea una nueva instancia del servidor HTTP.
   * Inicializa Express, configura middleware y rutas.
   */
  constructor() {
    this.app = express();
    this.port = parseInt(process.env.PORT || '3000');
    this.setupMiddleware();
    this.setupRoutes();
  }

  /**
   * Configura el middleware de Express para seguridad y funcionalidad.
   * 
   * **Middleware configurado:**
   * - Helmet: Headers de seguridad HTTP
   * - Rate Limiting: Límite de 100 requests por 15 minutos por IP
   * - CORS: Cross-Origin Resource Sharing
   * - Body Parser: Parsing de JSON y URL-encoded bodies
   * 
   * @example
   * ```typescript
   * // Se ejecuta automáticamente en el constructor
   * const server = new Server(); // Middleware ya configurado
   * ```
   */
  private setupMiddleware(): void {
    // Security middleware
    this.app.use(helmet());
    
    // Rate limiting
    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100 // limit each IP to 100 requests per windowMs
    });
    this.app.use(limiter);

    // CORS
    this.app.use(cors());
    
    // Body parsing
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  private setupRoutes(): void {
    // Initialize repositories and services
    const exampleRepository = RepositoryFactory.createExampleRepository();
    const exampleService = new ExampleService(exampleRepository);

    // Initialize use cases
    const createExampleUseCase = new CreateExampleUseCase(exampleRepository, exampleService);
    const getExampleUseCase = new GetExampleUseCase(exampleRepository);
    const getAllExamplesUseCase = new GetAllExamplesUseCase(exampleRepository);
    const updateExampleUseCase = new UpdateExampleUseCase(exampleRepository, exampleService);
    const deleteExampleUseCase = new DeleteExampleUseCase(exampleRepository);

    // Initialize controller
    const exampleController = new ExampleController(
      createExampleUseCase,
      getExampleUseCase,
      getAllExamplesUseCase,
      updateExampleUseCase,
      deleteExampleUseCase
    );

    // Setup routes
    this.app.use('/api/examples', exampleController.router);

    // Health check
    this.app.get('/health', (req, res) => {
      res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
    });

    // 404 handler
    this.app.use('*', (req, res) => {
      res.status(404).json({ error: 'Route not found' });
    });

    // Error handler
    this.app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
      console.error('Error:', error);
      res.status(500).json({ error: 'Internal server error' });
    });
  }

  async start(): Promise<void> {
    return new Promise((resolve) => {
      this.app.listen(this.port, () => {
        console.log(`🚀 Server running on port ${this.port}`);
        resolve();
      });
    });
  }
} 