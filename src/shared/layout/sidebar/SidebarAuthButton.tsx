import type { JSX } from "react";
import { FiLogIn, FiLogOut } from "react-icons/fi";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";

interface SidebarAuthButtonProps {
  isAuthenticated: boolean;
  isExpanded: boolean;
  onLogout: () => void;
  onLogin: () => void;
}

export function SidebarAuthButton({
  isAuthenticated,
  isExpanded,
  onLogout,
  onLogin,
}: SidebarAuthButtonProps): JSX.Element {
  const collapsedClass = !isExpanded ? "px-0 justify-center" : "";

  return (
    <div
      className={cn(
        "border-t border-border mt-2 w-full transition-all duration-300",
        isExpanded ? "p-3" : "p-1 py-2",
      )}
    >
      {isAuthenticated ? (
        <Button
          variant="danger"
          size="sm"
          fullWidth
          leftIcon={<FiLogOut className="w-4 h-4 shrink-0" />}
          onClick={onLogout}
          title={!isExpanded ? "Logout" : undefined}
          className={collapsedClass}
        >
          {isExpanded && <span className="whitespace-nowrap truncate">Logout</span>}
        </Button>
      ) : (
        <Button
          variant="primary"
          size="sm"
          fullWidth
          leftIcon={<FiLogIn className="w-4 h-4 shrink-0" />}
          onClick={onLogin}
          title={!isExpanded ? "Login" : undefined}
          className={collapsedClass}
        >
          {isExpanded && <span className="whitespace-nowrap truncate">Login</span>}
        </Button>
      )}
    </div>
  );
}
