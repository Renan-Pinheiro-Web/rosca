const onlyDigits = (value: string) => value.replace(/\D/g, "");

export const maskCnpj = (value: string) => {
  const digits = onlyDigits(value).slice(0, 14);

  let result = digits;
  if (digits.length > 2) result = `${digits.slice(0, 2)}.${digits.slice(2)}`;
  if (digits.length > 5) result = `${result.slice(0, 6)}.${result.slice(6)}`;
  if (digits.length > 8) result = `${result.slice(0, 10)}/${result.slice(10)}`;
  if (digits.length > 12) result = `${result.slice(0, 15)}-${result.slice(15)}`;

  return result;
};

export const maskPhone = (value: string) => {
  const digits = onlyDigits(value).slice(0, 11);

  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;

  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);

  if (digits.length <= 6) return `(${ddd}) ${rest}`;

  const isCellphone = digits.length > 10;
  const splitAt = isCellphone ? 5 : 4;
  const prefix = rest.slice(0, splitAt);
  const suffix = rest.slice(splitAt);

  return suffix ? `(${ddd}) ${prefix}-${suffix}` : `(${ddd}) ${prefix}`;
};
