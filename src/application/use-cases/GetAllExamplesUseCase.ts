import { IExampleRepository } from '../../domain/repositories/IExampleRepository';

export interface GetAllExamplesResponse {
  examples: Array<{
    id: string;
    name: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
    isRecentlyCreated: boolean;
    hasDescription: boolean;
  }>;
  total: number;
}

export class GetAllExamplesUseCase {
  constructor(private exampleRepository: IExampleRepository) {}

  async execute(): Promise<GetAllExamplesResponse> {
    // Get all examples
    const examples = await this.exampleRepository.findAll();

    // Transform to response format
    const examplesResponse = examples.map(example => ({
      id: example.id.value,
      name: example.name.value,
      description: example.description.value,
      createdAt: example.createdAt,
      updatedAt: example.updatedAt,
      isRecentlyCreated: example.isRecentlyCreated(),
      hasDescription: example.hasDescription()
    }));

    return {
      examples: examplesResponse,
      total: examples.length
    };
  }
} 