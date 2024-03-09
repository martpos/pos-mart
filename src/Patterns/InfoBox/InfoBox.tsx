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
    <section className="p-3 h-80 flex justify-center items-center">
      <div className="w-full flex justify-center items-center h-full rounded-md border-2 border-dashed border-spacing-4 px-20">
        <div className="flex flex-col gap-2 items-center justify-center">
          <Badge
            variant="secondary"
            className="w-10 flex items-center justify-center h-10 p-0 rounded-md"
          >
            {info && <Info strokeWidth={1.5} className="w-5 h-5 opacity-30" />}
            {alert && (
              <AlertCircle strokeWidth={1.5} className="w-5 h-5 opacity-30" />
            )}
            {error && (
              <XCircle strokeWidth={1.5} className="w-5 h-5 opacity-30" />
            )}
            {search && (
              <Search strokeWidth={1.5} className="w-5 h-5 opacity-30" />
            )}
            {success && (
              <Check strokeWidth={1.5} className="w-5 h-5 opacity-30" />
            )}
            {packageSearch && (
              <PackageSearch strokeWidth={1.5} className="w-5 h-5 opacity-30" />
            )}
            {searchX && (
              <SearchX strokeWidth={1.5} className="w-5 h-5 opacity-30" />
            )}
            {loading && (
              <Loader2
                strokeWidth={1.5}
                className="w-5 h-5 opacity-30 animate-spin"
              />
            )}
          </Badge>
          <p className="text-center opacity-50">{children}</p>
        </div>
      </div>
    </section>
  );
}
