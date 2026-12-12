import { useState } from 'react';

const BASE = import.meta.env.BASE_URL;

/**
 * Official Duhok Polytechnic University logo (downloaded from the university's
 * Digital Repository at build time; see scripts/fetch-dpu-logo.mjs).
 * The image is always shown with object-fit: contain so it is never stretched or cropped.
 * If the file is missing (e.g. offline local dev), a clearly marked placeholder is shown instead.
 */
export function DpuLogo({ variant = 'color', size = 44, className = '' }: { variant?: 'color' | 'white'; size?: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className={`logo-fallback ${className}`} style={{ width: size, height: size }} title="Placeholder — official DPU logo file not found">
        DPU<br />logo
      </span>
    );
  }
  return (
    <img
      src={`${BASE}brand/dpu-logo-${variant}.png`}
      alt="Duhok Polytechnic University logo"
      width={size}
      height={Math.round((size * 6592) / 6506)}
      className={className}
      style={{ objectFit: 'contain', width: size, height: 'auto' }}
      onError={() => setFailed(true)}
    />
  );
}
