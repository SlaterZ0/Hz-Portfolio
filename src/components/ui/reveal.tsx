import * as React from "react"
import { cn } from "@/lib/utils"
import { useInView } from "@/hooks/useInView"

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number
}

const Reveal = React.forwardRef<HTMLDivElement, RevealProps>(
  ({ className, delay = 0, style, children, ...props }, forwardedRef) => {
    const { ref, isInView } = useInView<HTMLDivElement>()

    return (
      <div
        ref={(node) => {
          ref.current = node
          if (typeof forwardedRef === "function") forwardedRef(node)
          else if (forwardedRef) forwardedRef.current = node
        }}
        className={cn(
          "transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none",
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
          className
        )}
        style={{ transitionDelay: `${delay}ms`, ...style }}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Reveal.displayName = "Reveal"

export { Reveal }
