import { useState, type JSX } from "react";
import { Input, Tag } from "@/shared/ui";
import { EyeIcon } from "@/assets/icons/EyeIcon";
import { SearchIcon } from "@/assets/icons/SearchIcon";

export function InputSection(): JSX.Element {
  const [inputVal, setInputVal] = useState("");
  const [searchVal, setSearchVal] = useState("");
  const [emailVal, setEmailVal] = useState("user@invalid-domain");
  return (
    <>
      <section
        id="input"
        className="bg-white rounded-lg border border-border p-6 shadow-xs space-y-6"
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 className="text-base font-bold text-text">2. Input</h2>
            <p className="text-xs text-text/60">
              Accessible inputs with label, helper text, error messages, sizes, and icon slots.
            </p>
          </div>
          <Tag variant="primary">Input.tsx</Tag>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input
            label="Standard Input"
            placeholder="e.g. Ayomide Olayode"
            helperText="Enter your display name"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />

          <Input
            label="With Left Icon"
            placeholder="Search repositories..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            leftIcon={<SearchIcon className="w-4 h-4" strokeWidth={2} />}
          />

          <Input
            label="With Right Icon"
            placeholder="Enter access token"
            rightIcon={<EyeIcon className="w-4 h-4" />}
          />

          <Input
            label="Input with Error State"
            type="email"
            value={emailVal}
            onChange={(e) => setEmailVal(e.target.value)}
            errorMessage="Please enter a valid email address."
          />

          <Input label="Small Input (sm)" inputSize="sm" placeholder="Small size (32px)" />

          <Input label="Large Input (lg)" inputSize="lg" placeholder="Large size (48px)" />

          <Input
            label="Disabled State"
            disabled
            defaultValue="Read-only system token"
            helperText="This field is locked"
          />
        </div>
      </section>
    </>
  );
}
