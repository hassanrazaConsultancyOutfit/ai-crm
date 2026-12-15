import { validateEnvironment } from '../src/config/environment';

describe('backend configuration', () => {
  it('reports invalid settings without echoing values', () => {
    const validate = () =>
      validateEnvironment({
        DATABASE_URL: 'invalid-secret',
        JWT_SECRET: 'short',
      });
    expect(validate).toThrow(/DATABASE_URL.*JWT_SECRET/);
    expect(validate).not.toThrow(/invalid-secret|short/);
  });

  it('coerces the port and provides a default JWT lifetime', () => {
    expect(
      validateEnvironment({
        DATABASE_URL: 'postgresql://demo@localhost/crm',
        JWT_SECRET: 'x'.repeat(32),
        PORT: '4000',
      }),
    ).toMatchObject({ PORT: 4000, JWT_EXPIRES_IN: '1h' });
  });
});
