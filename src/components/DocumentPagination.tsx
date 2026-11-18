import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DocumentPagination({
  page,
  totalPages,
  onPageChange,
  label,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  label: string;
}) {
  if (totalPages <= 1) return null;
  const firstPage = Math.max(1, Math.min(page - 1, totalPages - 2));
  const pageNumbers = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => firstPage + index,
  );
  return (
    <nav
      aria-label={label}
      className="mx-auto mt-6 flex max-w-3xl items-center justify-center gap-1.5"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Página anterior"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ArrowLeft aria-hidden="true" />
      </Button>
      {pageNumbers.map((number) => (
        <Button
          type="button"
          key={number}
          variant={number === page ? "default" : "ghost"}
          size="icon"
          aria-label={`Página ${number}`}
          aria-current={number === page ? "page" : undefined}
          onClick={() => onPageChange(number)}
        >
          {number}
        </Button>
      ))}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Próxima página"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <ArrowRight aria-hidden="true" />
      </Button>
    </nav>
  );
}
