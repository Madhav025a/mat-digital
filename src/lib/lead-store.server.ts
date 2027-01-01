// Saves form submissions in the MySQL database that GoDaddy Node.js Hosting attaches to the app.
// GoDaddy sets DB_HOST, DB_PORT, DB_NAME, DB_USER and DB_PASSWORD itself; nothing is stored in code.
import type { Connection } from "mysql2/promise";

export type StoredLead =
  | { kind: "contact"; id: string; name: string; email: string; company: string; message: string }
  | {
      kind: "application";
      id: string;
      fullName: string;
      email: string;
      company: string;
      application: unknown;
      score: number;
      outcome: string;
    };

const CREATE_CONTACT_TABLE = `CREATE TABLE IF NOT EXISTS contact_submissions (
  id CHAR(36) NOT NULL PRIMARY KEY,
  name VARCHAR(300) NOT NULL,
  email VARCHAR(320) NOT NULL,
  company VARCHAR(300) NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4`;

const CREATE_APPLICATION_TABLE = `CREATE TABLE IF NOT EXISTS homepage_applications (
  id CHAR(36) NOT NULL PRIMARY KEY,
  full_name VARCHAR(300) NOT NULL,
  email VARCHAR(320) NOT NULL,
  company VARCHAR(300) NOT NULL,
  application LONGTEXT NOT NULL,
  qualification_score INT NOT NULL,
  qualification_outcome VARCHAR(32) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4`;

type DatabaseSettings = { host: string; port: number; user: string; password: string; database: string };

function databaseSettings(): DatabaseSettings | null {
  const host = process.env["DB_HOST"];
  const user = process.env["DB_USER"];
  const password = process.env["DB_PASSWORD"];
  const database = process.env["DB_NAME"];
  if (!host || !user || !password || !database) return null;
  return { host, user, password, database, port: Number(process.env["DB_PORT"] || "3306") };
}

/** True when GoDaddy has attached its hosted database to the app. */
export function hostedDatabaseAvailable(): boolean {
  return databaseSettings() !== null;
}

const CERTIFICATE_ERRORS = /certificate|self.signed|HANDSHAKE_SSL_ERROR|TLS_NEGOTIATION_FAILED/i;

// GoDaddy's guide: connect with TLS and certificate checking, without hostname checks or a CA file.
// When only the certificate check fails, it says to keep the encryption and skip that check.
async function connect(settings: DatabaseSettings): Promise<Connection> {
  const mysql = await import("mysql2/promise");
  const options = { ...settings, connectTimeout: 10_000, disableEval: true };
  try {
    return await mysql.createConnection({ ...options, ssl: { rejectUnauthorized: true } });
  } catch (error) {
    const reason = error instanceof Error ? `${error.message} ${(error as { code?: string }).code ?? ""}` : String(error);
    if (!CERTIFICATE_ERRORS.test(reason)) throw error;
    console.warn("lead database certificate check failed; retrying encrypted without it");
    return mysql.createConnection({ ...options, ssl: { rejectUnauthorized: false } });
  }
}

/** Returns true when the submission was stored in the GoDaddy database. */
export async function saveLeadToHostedDatabase(lead: StoredLead): Promise<boolean> {
  const settings = databaseSettings();
  if (!settings) return false;
  let connection: Connection | undefined;
  try {
    connection = await connect(settings);
    if (lead.kind === "contact") {
      await connection.execute(CREATE_CONTACT_TABLE);
      await connection.execute(
        "INSERT INTO contact_submissions (id, name, email, company, message) VALUES (?, ?, ?, ?, ?)",
        [lead.id, lead.name, lead.email, lead.company, lead.message],
      );
    } else {
      await connection.execute(CREATE_APPLICATION_TABLE);
      await connection.execute(
        "INSERT INTO homepage_applications (id, full_name, email, company, application, qualification_score, qualification_outcome) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [lead.id, lead.fullName, lead.email, lead.company, JSON.stringify(lead.application), lead.score, lead.outcome],
      );
    }
    return true;
  } catch (error) {
    console.error("lead database save failed", error instanceof Error ? error.message : String(error));
    return false;
  } finally {
    if (connection) await connection.end().catch(() => undefined);
  }
}
