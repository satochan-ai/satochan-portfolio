import { Logo } from "@/components/ui/Logo";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-gold bg-bg">
      <div className="mx-auto flex w-full max-w-page flex-col gap-2 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-fg">
          <span className="sr-only">{site.name}</span>
          <Logo className="h-7 w-auto" />
        </p>
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
