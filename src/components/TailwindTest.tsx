/**
 * TailwindTest Component
 *
 * This component demonstrates that Tailwind CSS is working properly.
 * You can delete this file after verifying the setup.
 *
 * To test this component:
 * 1. Import it in App.tsx
 * 2. Render it: <TailwindTest />
 */

export function TailwindTest() {
  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="flex flex-col gap-3">
        {/* Test Card 1: Basic utilities */}
        <div className="bg-bg-secondary border border-white/10 rounded-lg p-4 shadow-lg">
          <h3 className="text-lg font-bold text-text-primary mb-2">
            Tailwind CSS ✓
          </h3>
          <p className="text-sm text-text-secondary">
            Utilities are working!
          </p>
        </div>

        {/* Test Card 2: Custom theme colors */}
        <div className="bg-gradient-to-br from-bg-primary to-bg-secondary border border-primary/30 rounded-lg p-4 shadow-glow">
          <h3 className="text-lg font-bold text-primary mb-2">
            Custom Theme ✓
          </h3>
          <p className="text-sm text-text-secondary">
            Using primary colors
          </p>
        </div>

        {/* Test Card 3: Animations */}
        <div className="bg-bg-secondary border border-white/10 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <span className="text-sm text-text-secondary">
              Animations working
            </span>
          </div>
        </div>

        {/* Test Card 4: Hover states */}
        <button className="bg-primary text-white px-4 py-2 rounded-lg font-semibold transition-all hover:bg-primary-hover hover:scale-105 active:scale-95 shadow-glow">
          Hover Me
        </button>
      </div>
    </div>
  );
}
