import { DatabaseType } from './DatabaseType';
import { MongoDBConnection } from './mongo/MongoDBConnection';
import { PostgreSQLConnection } from './postgres/PostgreSQLConnection';

export class DatabaseFactory {
  static create() {
    const databaseType = process.env.DATABASE_TYPE as DatabaseType || DatabaseType.MONGO;
    
    switch (databaseType) {
      case DatabaseType.MONGO:
        return new MongoDBConnection();
      case DatabaseType.POSTGRES:
        return new PostgreSQLConnection();
      default:
        throw new Error(`Unsupported database type: ${databaseType}`);
    }
  }
} 