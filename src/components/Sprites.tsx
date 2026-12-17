import type { SpriteId } from '../engine/types';

export function Sprite({ id }: { id: SpriteId }) {
  return (
    <svg className="sprite" viewBox="0 0 16 16" role="img" aria-label={label(id)}>
      <rect width="16" height="16" fill="var(--bg)" />
      {pixels(id)}
    </svg>
  );
}

function label(id: SpriteId): string {
  switch (id) {
    case 'founder':
      return 'Founder with a napkin';
    case 'counsel':
      return 'Counsel with a folder';
    case 'investor':
      return 'Investor';
    case 'pete':
      return 'Contractor with a backpack';
    case 'coffee':
      return 'Coffee cup';
    case 'ghost':
      return 'An unread email';
    case 'bank':
      return 'Bank';
    case 'wire':
      return 'Wire transfer';
    case 'sheet':
      return 'Cap table';
    default:
      return 'Document';
  }
}

function pixels(id: SpriteId) {
  const skin = 'var(--sprite-skin)';
  const ink = 'var(--sprite-ink)';
  const amber = 'var(--sprite-amber)';
  const paper = 'var(--sprite-paper)';
  const green = 'var(--sprite-green)';
  const blue = 'var(--sprite-blue)';
  if (id === 'coffee') {
    return (
      <>
        <rect x="5" y="4" width="6" height="2" fill={paper} />
        <rect x="4" y="6" width="8" height="6" fill={amber} />
        <rect x="12" y="7" width="2" height="3" fill={amber} />
        <rect x="6" y="12" width="4" height="1" fill={ink} />
      </>
    );
  }
  if (id === 'ghost') {
    return (
      <>
        <rect x="4" y="3" width="8" height="2" fill={paper} />
        <rect x="3" y="5" width="10" height="6" fill={paper} />
        <rect x="5" y="7" width="2" height="2" fill={ink} />
        <rect x="9" y="7" width="2" height="2" fill={ink} />
        <rect x="3" y="11" width="2" height="2" fill={paper} />
        <rect x="7" y="11" width="2" height="2" fill={paper} />
        <rect x="11" y="11" width="2" height="2" fill={paper} />
      </>
    );
  }
  if (id === 'bank' || id === 'wire') {
    return (
      <>
        <rect x="2" y="6" width="12" height="7" fill={blue} />
        <rect x="4" y="3" width="8" height="3" fill={paper} />
        <rect x="7" y="8" width="2" height="3" fill={ink} />
        <rect x="3" y="13" width="10" height="1" fill={amber} />
      </>
    );
  }
  if (id === 'sheet' || id === 'document') {
    return (
      <>
        <rect x="4" y="2" width="8" height="12" fill={paper} />
        <rect x="6" y="4" width="4" height="1" fill={ink} />
        <rect x="6" y="6" width="5" height="1" fill={amber} />
        <rect x="6" y="8" width="5" height="1" fill={green} />
        <rect x="6" y="10" width="3" height="1" fill={ink} />
      </>
    );
  }
  const shirt =
    id === 'investor'
      ? 'var(--sprite-shirt-investor)'
      : id === 'counsel'
        ? 'var(--sprite-shirt-counsel)'
        : id === 'pete'
          ? 'var(--sprite-shirt-pete)'
          : 'var(--sprite-shirt-founder)';
  const hair =
    id === 'investor'
      ? 'var(--sprite-hair-investor)'
      : id === 'counsel'
        ? 'var(--sprite-hair-counsel)'
        : id === 'pete'
          ? 'var(--sprite-hair-pete)'
          : 'var(--sprite-hair-founder)';
  return (
    <>
      <rect x="5" y="1" width="6" height="2" fill={hair} />
      <rect x="4" y="2" width="2" height="2" fill={hair} />
      <rect x="10" y="2" width="2" height="2" fill={hair} />
      <rect x="5" y="3" width="6" height="4" fill={skin} />
      <rect x="6" y="4" width="1" height="1" fill={ink} />
      <rect x="9" y="4" width="1" height="1" fill={ink} />
      <rect x="7" y="6" width="2" height="1" fill="var(--sprite-mouth)" />
      {id === 'investor' && (
        <>
          <rect x="5" y="4" width="6" height="1" fill="var(--sprite-glasses)" />
          <rect x="6" y="4" width="1" height="1" fill={blue} />
          <rect x="9" y="4" width="1" height="1" fill={blue} />
        </>
      )}
      <rect x="6" y="7" width="4" height="1" fill={skin} />
      <rect x="4" y="8" width="8" height="4" fill={shirt} />
      <rect x="3" y="8" width="1" height="3" fill={shirt} />
      <rect x="12" y="8" width="1" height="3" fill={shirt} />
      <rect x="5" y="12" width="2" height="3" fill={ink} />
      <rect x="9" y="12" width="2" height="3" fill={ink} />
      {id === 'founder' && <rect x="12" y="9" width="3" height="3" fill={paper} />}
      {id === 'pete' && <rect x="12" y="6" width="3" height="4" fill={amber} />}
      {id === 'counsel' && <rect x="12" y="8" width="3" height="4" fill={paper} />}
    </>
  );
}
