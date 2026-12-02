const whole = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });

/** Myanmar kyat: 4000 → "4,000 Ks". */
export const formatKs = (value: number) => `${whole.format(value)} Ks`;
