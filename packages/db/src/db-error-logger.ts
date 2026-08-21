type Severity = "warning" | "error" | "critical";

function getPgErrorCode(error: unknown): string | undefined {
  if (error && typeof error === "object" && "code" in error) {
    return String((error as { code: unknown }).code);
  }
  return undefined;
}

// Codes d'erreur PostgreSQL : https://www.postgresql.org/docs/current/errcodes-appendix.html
function classifySeverity(code: string | undefined): Severity {
  if (code === "23505" || code === "23503" || code === "23514") {
    // unique_violation / foreign_key_violation / check_violation : rejet de
    // donnees attendu, l'appelant peut le traiter (ex: formulaire invalide).
    return "warning";
  }
  if (code?.startsWith("08")) {
    // classe 08 : connection exception (base injoignable, reseau, etc.)
    return "critical";
  }
  return "error";
}

/**
 * Journalise une erreur d'acces aux donnees selon sa gravite, sans jamais
 * interrompre l'execution : cette fonction ne relance jamais l'erreur, c'est
 * a l'appelant de decider s'il la relance apres journalisation.
 */
export function logDataAccessError(operation: string, error: unknown): void {
  const code = getPgErrorCode(error);
  const severity = classifySeverity(code);
  const payload = {
    operation,
    severity,
    code,
    message: error instanceof Error ? error.message : String(error)
  };

  if (severity === "critical" || severity === "error") {
    console.error(`[db] echec de l'operation "${operation}"`, payload);
  } else {
    console.warn(`[db] donnees rejetees pour l'operation "${operation}"`, payload);
  }
}
