'use client'

import {FC, ReactNode} from "react"
import {Button} from "~/components/ui/button"
import {
  HybridTooltip,
  HybridTooltipContent,
  HybridTooltipTrigger,
} from "~/components/ui/hybrid-tooltip"

interface TooltipLinkButtonProps {
  href?: string | null
  label: string
  icon: ReactNode
  tooltipText: string
  className?: string
}

const TooltipLinkButton: FC<TooltipLinkButtonProps> = (
  {
    href,
    label,
    icon,
    tooltipText,
    className = "",
  }
) => {
  const isDisabled = !href

  return (
    <HybridTooltip>
      <HybridTooltipTrigger asChild>
        <div className="inline-block">
          <Button
            size="sm"
            variant="outline"
            className={`bg-transparent ${className}`}
            disabled={isDisabled}
          >
            <a
              href={href ?? "#"}
              className="flex items-center gap-2"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (isDisabled) e.preventDefault()
              }}
            >
              {icon}
              {label}
            </a>
          </Button>
        </div>
      </HybridTooltipTrigger>

      {isDisabled && (
        <HybridTooltipContent>
          <p>{tooltipText}</p>
        </HybridTooltipContent>
      )}
    </HybridTooltip>
  )
}

export default TooltipLinkButton
