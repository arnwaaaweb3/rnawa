'use client';

import dynamic from 'next/dynamic';

const Inner = dynamic(() => import('./DynInner'), { ssr: !1 });

export default function DynHost() {
  return <Inner />;
}
