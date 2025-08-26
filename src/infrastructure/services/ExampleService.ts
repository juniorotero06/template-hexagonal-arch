import { IExampleService } from '../../domain/services/IExampleService';
import { IExampleRepository } from '../../domain/repositories/IExampleRepository';

export class ExampleService implements IExampleService {
  constructor(private exampleRepository: IExampleRepository) {}

  validateExampleName(name: string): boolean {
    // Basic validation: name should be alphanumeric with spaces and hyphens
    const nameRegex = /^[a-zA-Z0-9\s\-_]+$/;
    return nameRegex.test(name) && name.length >= 2 && name.length <= 100;
  }

  generateExampleSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }

  async isExampleNameUnique(name: string): Promise<boolean> {
    const examples = await this.exampleRepository.findByName(name);
    return examples.length === 0;
  }
} 