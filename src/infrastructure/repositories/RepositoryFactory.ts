import { DatabaseType } from '../database/DatabaseType';
import { IExampleRepository } from '../../domain/repositories/IExampleRepository';
import { MongoExampleRepository } from '../database/mongo/ExampleRepository';
import { PostgresExampleRepository } from '../database/postgres/ExampleRepository';
import { PostgreSQLConnection } from '../database/postgres/PostgreSQLConnection';

export class RepositoryFactory {
  static createExampleRepository(): IExampleRepository {
    const databaseType = process.env.DATABASE_TYPE as DatabaseType || DatabaseType.MONGO;
    
    switch (databaseType) {
      case DatabaseType.MONGO:
        return new MongoExampleRepository();
      case DatabaseType.POSTGRES:
        const postgresConnection = new PostgreSQLConnection();
        return new PostgresExampleRepository(postgresConnection.getPool());
      default:
        throw new Error(`Unsupported database type: ${databaseType}`);
    }
  }
} 