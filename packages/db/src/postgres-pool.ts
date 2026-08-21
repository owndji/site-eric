import { Pool } from "pg";

/**
 * Cree un pool de connexions PostgreSQL a partir d'une chaine de connexion.
 * Isole la dependance directe a `pg` dans un seul endroit du package.
 */
export function createPostgresPool(connectionString: string): Pool {
  return new Pool({ connectionString });
}
