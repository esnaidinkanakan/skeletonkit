import { createContext, useContext, useMemo } from 'react';

export const SkeletonContext = createContext({});

const SCHEMES = {
  light: { baseColor: '#e8e6e1', highlightColor: '#f6f5f2' },
  dark: { baseColor: '#26262b', highlightColor: '#34343b' },
};

/**
 * Provides shared defaults to every skeleton below it.
 * Themes nest: an inner SkeletonTheme only overrides what it sets.
 *
 * <SkeletonTheme animation="wave" duration={1.2} scheme="dark">…</SkeletonTheme>
 */
export function SkeletonTheme({ children, scheme, ...theme }) {
  const parent = useContext(SkeletonContext);

  const own = Object.fromEntries(Object.entries(theme).filter(([, v]) => v !== undefined));
  const key = JSON.stringify(own);

  const value = useMemo(
    () => ({ ...parent, ...(scheme ? SCHEMES[scheme] : null), ...own }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [parent, scheme, key]
  );

  return <SkeletonContext.Provider value={value}>{children}</SkeletonContext.Provider>;
}

export const useSkeletonTheme = () => useContext(SkeletonContext);
