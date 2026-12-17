'use client';

import Image from 'next/image';
import { useCompany } from '../../context/CompanyContext';

export default function BrandLogo({ className = '', width = 210, height = 50 }) {
  const { currentCompany } = useCompany();

  const logoSrc = currentCompany.logoSrc || '/images/logo-aims-group.svg';

  return (
    <div className={`relative flex items-center shrink-0 transition-opacity duration-200 ${className}`}>
      <Image
        key={currentCompany.id}
        src={logoSrc}
        alt={`${currentCompany.name} Logo`}
        width={width}
        height={height}
        priority
        className="h-[38px] sm:h-[46px] w-auto max-w-[200px] sm:max-w-[240px] object-contain object-left drop-shadow-sm"
      />
    </div>
  );
}
