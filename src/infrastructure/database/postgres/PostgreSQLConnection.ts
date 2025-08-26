import { Pool } from 'pg';

export class PostgreSQLConnection {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      host: process.env.POSTGRES_HOST || 'localhost',
      port: parseInt(process.env.POSTGRES_PORT || '5432'),
      database: process.env.POSTGRES_DB || 'template',
      user: process.env.POSTGRES_USER || 'postgres',
      password: process.env.POSTGRES_PASSWORD || 'password',
    });
  }

  async connect(): Promise<void> {
    try {
      await this.pool.query('SELECT NOW()');
      console.log('✅ PostgreSQL connected successfully');
      
      // Create tables if they don't exist
      await this.createTables();
    } catch (error) {
      console.error('❌ PostgreSQL connection failed:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    try {
      await this.pool.end();
      console.log('✅ PostgreSQL disconnected successfully');
    } catch (error) {
      console.error('❌ PostgreSQL disconnection failed:', error);
      throw error;
    }
  }

  getPool(): Pool {
    return this.pool;
  }

  private async createTables(): Promise<void> {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS examples (
        id VARCHAR(255) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        created_at TIMESTAMP NOT NULL,
        updated_at TIMESTAMP NOT NULL
      );
    `;

    try {
      await this.pool.query(createTableQuery);
      console.log('✅ PostgreSQL tables created successfully');
    } catch (error) {
      console.error('❌ Failed to create PostgreSQL tables:', error);
      throw error;
    }
  }
} 