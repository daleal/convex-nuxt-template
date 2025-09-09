export const fromEnv = (key: string) => {
  return process.env[key] as string | undefined;
};
