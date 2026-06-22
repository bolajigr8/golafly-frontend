export const metadata = {
  title: "Authentication | GOLAFLY",
  description: "Authentication pages for GOLAFLY admin",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-background">
      {/* Left Panel - Static Brand Panel (Hidden on mobile) */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col items-start justify-center px-20 py-20 relative"
        style={{
          backgroundImage:
            "linear-gradient(135.038deg, var(--dash-bg) 0%, rgb(10, 15, 12) 100%)",
          borderRight: "1px solid rgba(0, 0, 0, 0.08)",
        }}
      >
        <div className="max-w-md space-y-12">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/golaflyIcon.png"
              alt="Golafly Logo"
              className="size-16 object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-2xl font-bold tracking-tight text-white">
                GOLAFLY
              </span>
              <span className="text-dash-text-dim text-[10px] tracking-wider uppercase">
                Admin
              </span>
            </div>
          </div>

          {/* Heading */}
          <div>
            <h1 className="text-5xl font-bold tracking-tight text-white leading-tight mb-6">
              Everything you need
              <br />
              to manage your club.
            </h1>
            <p className="text-lg text-muted-foreground">
              Secure access to player data, scouting reports, and
              <br />
              performance analytics.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Dynamic Form Panel */}
      <div className="flex w-full lg:w-1/2 flex-1 flex-col items-center justify-center bg-black px-4 py-8 lg:px-20 lg:py-20">
        {/* Mobile Logo */}
        <div className="flex items-center self-start gap-2 mb-8 lg:hidden">
          <img
            src="/golaflyIcon.png"
            alt="Golafly Logo"
            className="size-12 object-contain"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-white font-bold text-sm tracking-[1.5px] uppercase">
              GOLAFLY
            </span>
            <span className="text-dash-text-dim text-[10px] tracking-wider uppercase">
              Admin
            </span>
          </div>
        </div>
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
