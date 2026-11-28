export default function Logo({ className = "" }: { className?: string }) {
    return (
        <svg
            className={`w-7 h-7 ${className}`}
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <rect
                x="4"
                y="4"
                width="92"
                height="92"
                rx="22"
                className="fill-neutral-900 dark:fill-white"
            />
            <circle
                cx="50"
                cy="50"
                r="38"
                className="fill-white dark:fill-neutral-900"
            />
            <path
                d="M 46,79 C 33,78 26,70 28,60 C 30,53 33,49 30,44 C 27,39 20,40 19,46 C 18,50 22,53 26,51 C 23,55 17,53 16,47 C 14,39 20,33 28,34 C 36,35 40,42 38,50 C 37,57 34,60 36,65 C 38,69 42,72 48,72 Z"
                className="fill-neutral-900 dark:fill-white"
            />
            <path
                d="M 46,38 L 41,23 L 54,32 C 57,31 62,31 65,32 L 77,23 L 73,38 C 76,43 77,50 74,57 C 72,62 67,65 63,67 C 68,70 72,76 73,84 L 46,84 C 47,76 50,70 55,67 C 51,65 47,62 44,57 C 41,50 42,43 46,38 Z"
                className="fill-neutral-900 dark:fill-white"
            />
        </svg>
    );
}
