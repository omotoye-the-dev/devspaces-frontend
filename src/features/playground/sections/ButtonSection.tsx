import { useState, type JSX } from "react";
import { Button, Tag } from "@/shared/ui";
import { ArrowRightIcon } from "@/assets/icons/ArrowRightIcon";
import { PlusIcon } from "@/assets/icons/PlusIcon";

export function ButtonSection(): JSX.Element {
  const [btnLoading, setBtnLoading] = useState(false);
  return (
    <>
      <section
        id="button"
        className="bg-white rounded-lg border border-border p-6 shadow-xs space-y-6"
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 className="text-base font-bold text-text">1. Button</h2>
            <p className="text-xs text-text/60">
              Variants, sizes, loading spinners, icons, and disabled states.
            </p>
          </div>
          <Tag variant="primary">Button.tsx</Tag>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text/50">Variants</h3>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="teal">Teal</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text/50">Sizes</h3>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small (sm)</Button>
            <Button size="md">Medium (md)</Button>
            <Button size="lg">Large (lg)</Button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text/50">
            States & Icons
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              isLoading={btnLoading}
              onClick={() => {
                setBtnLoading(true);
                setTimeout(() => setBtnLoading(false), 1500);
              }}
            >
              {btnLoading ? "Processing..." : "Click for Loading State"}
            </Button>
            <Button disabled>Disabled Button</Button>
            <Button variant="primary" leftIcon={<PlusIcon className="w-4 h-4" />}>
              With Left Icon
            </Button>
            <Button variant="secondary" rightIcon={<ArrowRightIcon className="w-4 h-4" />}>
              With Right Icon
            </Button>
          </div>
        </div>

        <div className="space-y-2 max-w-sm">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text/50">
            Full Width (fullWidth)
          </h3>
          <Button variant="primary" fullWidth>
            Full Width Action
          </Button>
        </div>
      </section>
    </>
  );
}
