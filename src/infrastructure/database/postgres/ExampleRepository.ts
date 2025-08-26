import { Pool } from 'pg';
import { Example, ExampleId, ExampleName, ExampleDescription } from '../../../domain/entities/Example';
import { IExampleRepository } from '../../../domain/repositories/IExampleRepository';

interface ExampleRow {
  id: string;
  name: string;
  description: string;
  created_at: Date;
  updated_at: Date;
}

export class PostgresExampleRepository implements IExampleRepository {
  constructor(private pool: Pool) {}

  async save(example: Example): Promise<Example> {
    const query = `
      INSERT INTO examples (id, name, description, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const values = [
      example.id.value,
      example.name.value,
      example.description.value,
      example.createdAt,
      example.updatedAt
    ];

    const result = await this.pool.query<ExampleRow>(query, values);
    return this.mapToDomain(result.rows[0]);
  }

  async findById(id: ExampleId): Promise<Example | null> {
    const query = 'SELECT * FROM examples WHERE id = $1';
    const result = await this.pool.query<ExampleRow>(query, [id.value]);

    if (result.rows.length === 0) return null;
    return this.mapToDomain(result.rows[0]);
  }

  async findAll(): Promise<Example[]> {
    const query = 'SELECT * FROM examples ORDER BY created_at DESC';
    const result = await this.pool.query<ExampleRow>(query);
    return result.rows.map(row => this.mapToDomain(row));
  }

  async update(example: Example): Promise<Example> {
    const query = `
      UPDATE examples 
      SET name = $1, description = $2, updated_at = $3
      WHERE id = $4
      RETURNING *
    `;

    const values = [
      example.name.value,
      example.description.value,
      example.updatedAt,
      example.id.value
    ];

    const result = await this.pool.query<ExampleRow>(query, values);
    
    if (result.rows.length === 0) {
      throw new Error('Example not found');
    }

    return this.mapToDomain(result.rows[0]);
  }

  async delete(id: ExampleId): Promise<void> {
    const query = 'DELETE FROM examples WHERE id = $1';
    const result = await this.pool.query(query, [id.value]);
    
    if (result.rowCount === 0) {
      throw new Error('Example not found');
    }
  }

  async findByName(name: string): Promise<Example[]> {
    const query = 'SELECT * FROM examples WHERE name = $1';
    const result = await this.pool.query<ExampleRow>(query, [name]);
    return result.rows.map(row => this.mapToDomain(row));
  }

  private mapToDomain(row: ExampleRow): Example {
    return new Example(
      new ExampleId(row.id),
      new ExampleName(row.name),
      new ExampleDescription(row.description),
      row.created_at,
      row.updated_at
    );
  }
} 