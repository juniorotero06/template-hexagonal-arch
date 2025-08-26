import { ExampleId } from '../../domain/entities/Example';
import { IExampleRepository } from '../../domain/repositories/IExampleRepository';

export interface GetExampleResponse {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  isRecentlyCreated: boolean;
  hasDescription: boolean;
}

export class GetExampleUseCase {
  constructor(private exampleRepository: IExampleRepository) {}

  async execute(id: string): Promise<GetExampleResponse> {
    // Validate input
    if (!id || id.trim().length === 0) {
      throw new Error('ID is required');
    }

    // Find example
    const example = await this.exampleRepository.findById(new ExampleId(id));
    
    if (!example) {
      throw new Error('Example not found');
    }

    // Return response
    return {
      id: example.id.value,
      name: example.name.value,
      description: example.description.value,
      createdAt: example.createdAt,
      updatedAt: example.updatedAt,
      isRecentlyCreated: example.isRecentlyCreated(),
      hasDescription: example.hasDescription()
    };
  }
} 