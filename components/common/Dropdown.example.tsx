// app/demo/page.tsx

import { Globe, Search } from "lucide-react";
import { useState } from "react";
import Dropdown from "./Dropdown";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "svelte", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
];

export default function DropdownDemo() {
  const [value1, setValue1] = useState("next");

  return (
    <div className="min-h-screen bg-gray-50 p-10 dark:bg-gray-900">
      <h1 className="mb-10 text-3xl font-bold">Dropdown Styles Demo</h1>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Dropdown
          label="Default"
          options={frameworks}
          value={value1}
          onChange={setValue1}
        />

        <Dropdown
          label="Outline"
          variant="outline"
          options={frameworks}
          placeholder="Choose framework"
        />

        <Dropdown
          label="Ghost"
          variant="ghost"
          size="lg"
          options={frameworks}
          leftIcon={<Globe className="h-5 w-5" />}
        />

        <Dropdown
          label="Filled"
          variant="filled"
          size="sm"
          options={frameworks}
        />

        <Dropdown label="Underline" variant="underline" options={frameworks} />

        <Dropdown
          label="Searchable"
          options={[
            ...frameworks,
            ...Array(20)
              .fill(null)
              .map((_, i) => ({
                value: `opt-${i}`,
                label: `Option ${i + 6}`,
              })),
          ]}
          searchable
          placeholder="Type to search..."
          leftIcon={<Search className="h-4 w-4" />}
        />

        <Dropdown label="With Loading" options={frameworks} loading />

        <Dropdown
          label="Disabled"
          options={frameworks}
          disabled
          placeholder="Can't select"
        />
      </div>
    </div>
  );
}
