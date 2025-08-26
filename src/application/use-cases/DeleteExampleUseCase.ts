import { ExampleId } from '../../domain/entities/Example';
import { IExampleRepository } from '../../domain/repositories/IExampleRepository';

export interface DeleteExampleResponse {
  success: boolean;
  message: string;
}

export class DeleteExampleUseCase {
  constructor(private exampleRepository: IExampleRepository) {}

  async execute(id: string): Promise<DeleteExampleResponse> {
    // Validate input
    if (!id || id.trim().length === 0) {
      throw new Error('ID is required');
    }

    // Check if example exists
    const existingExample = await this.exampleRepository.findById(new ExampleId(id));
    if (!existingExample) {
      throw new Error('Example not found');
    }

    // Delete example
    await this.exampleRepository.delete(new ExampleId(id));

    return {
      success: true,
      message: 'Example deleted successfully'
    };
  }
} 