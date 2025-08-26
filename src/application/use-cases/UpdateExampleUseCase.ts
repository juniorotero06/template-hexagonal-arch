import { ExampleId } from '../../domain/entities/Example';
import { IExampleRepository } from '../../domain/repositories/IExampleRepository';
import { IExampleService } from '../../domain/services/IExampleService';

export interface UpdateExampleRequest {
  id: string;
  name?: string;
  description?: string;
}

export interface UpdateExampleResponse {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export class UpdateExampleUseCase {
  constructor(
    private exampleRepository: IExampleRepository,
    private exampleService: IExampleService
  ) {}

  async execute(request: UpdateExampleRequest): Promise<UpdateExampleResponse> {
    // Validate input
    if (!request.id || request.id.trim().length === 0) {
      throw new Error('ID is required');
    }

    // Find existing example
    const existingExample = await this.exampleRepository.findById(new ExampleId(request.id));
    if (!existingExample) {
      throw new Error('Example not found');
    }

    // Validate name if provided
    if (request.name !== undefined) {
      if (!request.name || request.name.trim().length === 0) {
        throw new Error('Name cannot be empty');
      }

      if (!this.exampleService.validateExampleName(request.name)) {
        throw new Error('Invalid name format');
      }

      // Check if new name is unique (excluding current example)
      const examplesWithSameName = await this.exampleRepository.findByName(request.name);
      const nameExists = examplesWithSameName.some(ex => ex.id.value !== request.id);
      if (nameExists) {
        throw new Error('Example with this name already exists');
      }
    }

    // Update example
    const updatedExample = existingExample.update(request.name, request.description);

    // Save to repository
    const savedExample = await this.exampleRepository.update(updatedExample);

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