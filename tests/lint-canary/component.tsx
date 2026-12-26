// expect oxlint: solid(no-destructure), solid(reactivity), solid(no-react-specific-props), tailwindcss(no-conflicting-classes), tailwindcss(no-unknown-classes)
import { createSignal } from "solid-js";

export function Canary({ name }: { name: string }) {
    const [count] = createSignal(0);
    const initial = count();
    return (
        <p className="p-2" class="not-a-tailwind-class p-2 p-4">
            {name} {initial}
        </p>
    );
}
