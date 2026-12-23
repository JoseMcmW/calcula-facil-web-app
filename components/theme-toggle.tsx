"use client"
import type { Dictionary } from "@/types/dictionary"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useMounted } from "@/hooks/use-mounted"

export function ThemeToggle({ labels }: { labels: Dictionary["theme"] }) {
  const { setTheme } = useTheme()
  const mounted = useMounted()

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" aria-label={labels.toggle} disabled>
        <Sun className="h-5 w-5" />
        <span className="sr-only">{labels.toggle}</span>
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={labels.toggle}>
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">{labels.toggle}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>{labels.light}</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>{labels.dark}</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>{labels.system}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
