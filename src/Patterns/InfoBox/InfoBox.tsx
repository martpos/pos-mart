import { Badge } from "@/components/ui/badge";
import {
  AlertCircle,
  Check,
  Info,
  Loader2,
  PackageSearch,
  Search,
  SearchX,
  XCircle,
} from "lucide-react";
import React from "react";

interface InfoBoxProps {
  children?: React.ReactNode;
  info?: boolean;
  search?: boolean;
  error?: boolean;
  success?: boolean;
  alert?: boolean;
  packageSearch?: boolean;
  loading?: boolean;
  searchX?: boolean;
}

export function InfoBox(props: InfoBoxProps) {
  const {
    children = "Info box is a component to display a message as information",
    info,
    alert,
    error,
    search,
    success,
    loading,
    packageSearch,
    searchX,
  } = props;
  return (
    <section className="p-5 pt-8 h-80 flex justify-center items-center">
      <div className="w-full flex justify-center items-center h-full rounded-md border-2 border-dashed border-spacing-4 px-20">
        <div className="flex flex-col gap-2 items-center justify-center">
          {info && <Info strokeWidth={1.5} className="w-5 h-5 opacity-50" />}
          {alert && (
            <AlertCircle strokeWidth={1.5} className="w-5 h-5 opacity-50" />
          )}
          {error && (
            <XCircle strokeWidth={1.5} className="w-5 h-5 opacity-50" />
          )}
          {search && (
            <Search strokeWidth={1.5} className="w-5 h-5 opacity-50" />
          )}
          {success && (
            <Check strokeWidth={1.5} className="w-5 h-5 opacity-50" />
          )}
          {packageSearch && (
            <PackageSearch strokeWidth={1.5} className="w-5 h-5 opacity-50" />
          )}
          {searchX && (
            <SearchX strokeWidth={1.5} className="w-5 h-5 opacity-50" />
          )}
          {loading && (
            <Loader2
              strokeWidth={1.5}
              className="w-5 h-5 opacity-30 animate-spin"
            />
          )}
          <p className="text-center opacity-50">{children}</p>
        </div>
      </div>
    </section>
  );
}
