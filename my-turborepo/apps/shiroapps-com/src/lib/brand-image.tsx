import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'
export const ogAlt = 'ShiroApps'

export function createBrandImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#ffffff',
          borderBottom: '16px solid #DC0019',
          padding: '80px',
        }}
      >
        <div
          style={{
            width: 140,
            height: 140,
            backgroundColor: '#DC0019',
            borderRadius: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontSize: 88,
            fontWeight: 700,
          }}
        >
          S
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginLeft: 40,
          }}
        >
          <div
            style={{
              fontSize: 92,
              fontWeight: 700,
              color: '#0a0a0a',
              lineHeight: 1,
            }}
          >
            ShiroApps
          </div>
          <div
            style={{
              fontSize: 36,
              color: '#DC0019',
              marginTop: 18,
            }}
          >
            www.shiroapps.com
          </div>
        </div>
      </div>
    ),
    { ...ogSize }
  )
}
