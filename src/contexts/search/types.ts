import { Dispatch, ReactNode, SetStateAction } from "react";

export interface ValuesContext<ResultsType> {
  startSearch(): Promise<void>;
  clearSearch(): void;
  results: ResultsType | null;
  isSearch: boolean;
  setSearchValue: Dispatch<SetStateAction<string>>;
  searchValue: string;
}

export interface PropsSearchProvider<ResultsType> {
  children?: ReactNode;
  funcSearch?: (search: string) => Promise<ResultsType>;
  localStorageName?: string;
}
