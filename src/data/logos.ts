/** The logo of each protocol, shared by the cards and the protocol pages. */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/home/logo-*.webp', { eager: true });

const SHARED: Record<string, string> = {
  arc20: 'atomicals', atomicals_nft: 'atomicals', realms: 'atomicals', subrealms: 'atomicals',
  runes_native: 'runes', tap_doge: 'tap', dmt: 'tap', op_return: 'op-return', op_names: 'op-return',
  op_inscriptions: 'op-return', op_drop: 'op-drop', rare_sats: 'ordinals', ordex: 'ordinals',
};

export const logo = (id: string) => files[`../assets/home/logo-${SHARED[id] ?? id}.webp`]?.default;

/** White marks need a dark plate, black marks a light one, in both themes. */
export const plate = (id: string) =>
  ['ordinals', 'tap'].includes(SHARED[id] ?? id) ? 'dark' : id === 'stamps' ? 'light' : undefined;

/** Two letters for a protocol without a logo. */
export const initials = (name: string) => name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase();
