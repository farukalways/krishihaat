import { ErrorState } from "@/components/ui/ErrorState";

export default function NotFound() {
  return (
    <ErrorState
      code="404"
      title="Page not found"
      description="The page you’re looking for may have moved or no longer exists."
    />
  );
}
