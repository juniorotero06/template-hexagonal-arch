import mongoose, { Schema, Document } from 'mongoose';
import { Example, ExampleId, ExampleName, ExampleDescription } from '../../../domain/entities/Example';
import { IExampleRepository } from '../../../domain/repositories/IExampleRepository';

/**
 * Interfaz que define la estructura del documento MongoDB para Example.
 * Mapea los campos de la entidad de dominio a la estructura de MongoDB.
 * 
 * @example
 * ```typescript
 * const doc: ExampleDocument = {
 *   _id: "example_123",
 *   name: "Mi Example",
 *   description: "Descripción",
 *   createdAt: new Date(),
 *   updatedAt: new Date()
 * };
 * ```
 */
interface ExampleDocument extends Document {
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
 * Schema de MongoDB para la colección de Examples.
 * Define la estructura, validaciones y configuración de la colección.
 * 
 * @example
 * ```typescript
 * // El schema se aplica automáticamente al crear documentos
 * const doc = new ExampleModel({
 *   name: "Mi Example",
 *   description: "Descripción"
 * });
 * ```
 */
const ExampleSchema = new Schema<ExampleDocument>({
  name: { type: String, required: true, maxlength: 100 },
  description: { type: String, maxlength: 500 },
  createdAt: { type: Date, required: true, default: Date.now },
  updatedAt: { type: Date, required: true, default: Date.now }
});

/**
 * Modelo de Mongoose para la colección Examples.
 * Proporciona métodos para interactuar con la base de datos MongoDB.
 */
const ExampleModel = mongoose.model<ExampleDocument>('Example', ExampleSchema);

/**
 * Adaptador de salida (Output Adapter) que implementa la persistencia de Examples usando MongoDB.
 * 
 * **Arquitectura**: Output Adapter (Implementación de Repositorio)
 * 
 * Esta clase implementa el puerto IExampleRepository usando MongoDB como tecnología
 * de persistencia. Se encarga de:
 * - Convertir entidades de dominio a documentos MongoDB
 * - Convertir documentos MongoDB a entidades de dominio
 * - Ejecutar operaciones CRUD en la base de datos
 * - Manejar errores específicos de MongoDB
 * 
 * @example
 * ```typescript
 * const repository = new MongoExampleRepository();
 * const example = await repository.findById(new ExampleId("example_123"));
 * const saved = await repository.save(Example.create("Nuevo", "Desc"));
 * ```
 */
export class MongoExampleRepository implements IExampleRepository {
  /**
   * Guarda un nuevo Example en MongoDB.
   * 
   * @param {Example} example - La entidad Example a guardar
   * @returns {Promise<Example>} El Example guardado
   * @throws {Error} Si hay un error en la persistencia
   */
  async save(example: Example): Promise<Example> {
    const document = new ExampleModel({
      _id: example.id.value,
      name: example.name.value,
      description: example.description.value,
      createdAt: example.createdAt,
      updatedAt: example.updatedAt
    });

    const saved = await document.save();
    return this.mapToDomain(saved);
  }

  async findById(id: ExampleId): Promise<Example | null> {
    const document = await ExampleModel.findById(id.value).exec();
    if (!document) return null;
    return this.mapToDomain(document);
  }

  async findAll(): Promise<Example[]> {
    const documents = await ExampleModel.find().exec();
    return documents.map(doc => this.mapToDomain(doc));
  }

  async update(example: Example): Promise<Example> {
    const updated = await ExampleModel.findByIdAndUpdate(
      example.id.value,
      {
        name: example.name.value,
        description: example.description.value,
        updatedAt: example.updatedAt
      },
      { new: true }
    ).exec();

    if (!updated) throw new Error('Example not found');
    return this.mapToDomain(updated);
  }

  async delete(id: ExampleId): Promise<void> {
    const result = await ExampleModel.findByIdAndDelete(id.value).exec();
    if (!result) throw new Error('Example not found');
  }

  async findByName(name: string): Promise<Example[]> {
    const documents = await ExampleModel.find({ name }).exec();
    return documents.map(doc => this.mapToDomain(doc));
  }

  private mapToDomain(document: ExampleDocument): Example {
    return new Example(
      new ExampleId(document._id.toString()),
      new ExampleName(document.name),
      new ExampleDescription(document.description),
      document.createdAt,
      document.updatedAt
    );
  }
} 