const version = process.env.NEXT_PUBLIC_VERSION
const buildTime = process.env.NEXT_PUBLIC_BUILD_TIME

function formatBuildDate(iso: string) {
  try {
    return new Date(iso).toISOString().slice(0, 10)
  } catch {
    return null
  }
}

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const buildDate = buildTime ? formatBuildDate(buildTime) : null

  return (
    <footer className="mt-auto flex w-full flex-col items-center gap-4 border-t border-border px-10 py-10">
      <p className="font-mono text-sm font-semibold text-accent">$ exit 0</p>
      <p className="font-mono text-center text-xs text-fg-muted">
        © {currentYear} SHUU
      </p>
      {(version || buildDate) && (
        <p className="font-mono text-center text-[10px] text-fg-subtle">
          {version && `v${version}`}
          {version && buildDate && ' · '}
          {buildDate && `built ${buildDate}`}
        </p>
      )}
      <p className="font-mono text-center text-[10px] text-fg-subtle">
        {/* CC attribution required by license */}
        <a
          href="https://skfb.ly/opQYA"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg-muted transition-colors duration-fast"
        >
          &quot;Dog Harvest Moon&quot;
        </a>
        {' '}by{' '}
        <a
          href="https://sketchfab.com/Smoon"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg-muted transition-colors duration-fast"
        >
          Smoon
        </a>
        {' '}is licensed under{' '}
        <a
          href="http://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg-muted transition-colors duration-fast"
        >
          CC BY 4.0
        </a>
      </p>
    </footer>
  )
}
