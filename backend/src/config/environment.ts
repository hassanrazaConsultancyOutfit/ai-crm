export interface Environment {
  DATABASE_URL: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  GEMINI_API_KEY?: string;
  PORT: number;
}

function isPostgresUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      ['postgres:', 'postgresql:'].includes(url.protocol) &&
      Boolean(url.hostname && url.username && url.pathname.slice(1))
    );
  } catch {
    return false;
  }
}

export function validateEnvironment(
  input: Record<string, unknown>,
): Environment {
  const stringValue = (key: string): string =>
    typeof input[key] === 'string' ? input[key].trim() : '';
  const databaseUrl = stringValue('DATABASE_URL');
  const jwtSecret = stringValue('JWT_SECRET');
  const jwtExpiresIn = stringValue('JWT_EXPIRES_IN') || '1h';
  const rawPort = stringValue('PORT') || '3001';
  const port = Number(rawPort);
  const errors: string[] = [];

  if (!isPostgresUrl(databaseUrl))
    errors.push('DATABASE_URL must be a PostgreSQL URL');
  if (jwtSecret.length < 32)
    errors.push('JWT_SECRET must contain at least 32 characters');
  if (!/^[1-9]\d{0,5}[smhd]$/.test(jwtExpiresIn)) {
    errors.push('JWT_EXPIRES_IN must be a positive duration such as 15m or 1h');
  }
  if (
    !/^\d+$/.test(rawPort) ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    errors.push('PORT must be an integer from 1 to 65535');
  }
  if (errors.length)
    throw new Error(`Invalid backend configuration. ${errors.join('. ')}.`);

  return {
    DATABASE_URL: databaseUrl,
    JWT_SECRET: jwtSecret,
    JWT_EXPIRES_IN: jwtExpiresIn,
    GEMINI_API_KEY: stringValue('GEMINI_API_KEY') || undefined,
    PORT: port,
  };
}
