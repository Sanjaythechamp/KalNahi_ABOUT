import { ImageResponse } from 'next/og';

// The picture shown when the about page's link is shared in a chat or a post.
export const alt = 'kalNahi AI. The assistant that rings your phone when it is time.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
// Drawn once when the site is built, so a host that serves plain files can serve it too.
export const dynamic = 'force-static';

const petals = [
  ['M18 39C-3 36-3 12 13 3c7-4 13 4 8 11Q9 29 18 39', '#ffffff'],
  ['M9 32Q15 9 32 6c10-1 10 12-1 15Q16 24 9 32', '#ff5a36'],
  ['M13 30Q25 18 35 29c6 8-4 13-11 8Z', '#8b97a8'],
];

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 64,
        color: '#fff',
        backgroundColor: '#11131a',
        backgroundImage:
          'radial-gradient(circle at 12% 0%, rgba(255,90,54,0.6), rgba(255,90,54,0) 46%), radial-gradient(circle at 96% 100%, rgba(255,90,54,0.45), rgba(255,90,54,0) 50%)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 40, fontWeight: 600 }}>
        <svg width="56" height="56" viewBox="0 0 40 40" style={{ marginRight: 14 }}>
          {petals.map(([d, fill]) => (
            <path key={d} d={d} fill={fill} />
          ))}
        </svg>
        kalNahi
      </div>
      <div style={{ display: 'flex', fontSize: 230, fontWeight: 700, letterSpacing: -12, lineHeight: 1 }}>
        Kal nahi.
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 38 }}>
        <div style={{ display: 'flex', maxWidth: 700, lineHeight: 1.25 }}>
          The assistant that rings your phone when it is time.
        </div>
        <div style={{ display: 'flex', color: '#ff5a36', fontWeight: 600 }}>Not tomorrow. Today.</div>
      </div>
    </div>,
    size,
  );
}
