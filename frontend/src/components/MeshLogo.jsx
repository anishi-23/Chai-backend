import { Link } from 'react-router-dom'

export function MeshLogo({ variant = 'dark', size = 'md', to = '/' }) {
  const textColor = variant === 'light' ? 'text-[#161514]' : 'text-[#e8e5df]'
  const iconColor = variant === 'light' ? '#1e1c1a' : '#d8d4cc'
  const height = size === 'sm' ? 18 : size === 'lg' ? 28 : 22
  const width = Math.round(height * 1.45)

  const content = (
    <span className={`inline-flex items-center gap-2.5 select-none group ${textColor}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 38 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      >
        {/* Signature woven/ribbon "m" mark from screenshots */}
        <path
          d="M3.5 19.5V8.5C3.5 5.46 5.96 3 9 3C12.04 3 14.5 5.46 14.5 8.5V19.5"
          stroke={iconColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M11.5 19.5V8.5C11.5 5.46 13.96 3 17 3C20.04 3 22.5 5.46 22.5 8.5V19.5"
          stroke={iconColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M19.5 19.5V8.5C19.5 5.46 21.96 3 25 3C28.04 3 30.5 5.46 30.5 8.5V19.5"
          stroke={iconColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M27.5 19.5V10C27.5 7.24 29.74 5 32.5 5C34.2 5 35.5 6.2 35.5 8V15.5"
          stroke={iconColor}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeOpacity="0.82"
        />
      </svg>
      <span
        className={`font-display font-semibold tracking-[-0.035em] leading-none ${
          size === 'sm' ? 'text-[16px]' : size === 'lg' ? 'text-[24px]' : 'text-[19px]'
        }`}
      >
        ProfileHub
      </span>
    </span>
  )

  if (!to) return content
  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  )
}
