export interface query {
  name: string;
  value: number | string;
}

export function queryString(querys: query[]): string {
  return querys.map((query) => `${query.name}=${query.value}`).join("&");
}
