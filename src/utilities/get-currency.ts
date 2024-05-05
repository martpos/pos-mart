export function getCurrency(country: string): string | undefined {
  const currenciesByCountry: { [key: string]: string } = {
    ar: "ARS",
    bo: "BOB",
    br: "BRL",
    cl: "CLP",
    co: "COP",
    ec: "USD",
    fk: "FKP",
    gy: "GYD",
    py: "PYG",
    pe: "PEN",
    sr: "SRD",
    uy: "UYU",
    ve: "VES",
    bz: "BZD",
    cr: "CRC",
    sv: "USD",
    gt: "GTQ",
    hn: "HNL",
    ni: "NIO",
    pa: "PAB",
    ca: "CAD",
    mx: "MXN",
    us: "USD",
    cu: "CUP",
    do: "DOP",
    ht: "HTG",
    jm: "JMD",
    pr: "USD",
  };

  return currenciesByCountry[country] || undefined;
}
