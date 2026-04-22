import { Suspense } from 'react';
import { ChatPage } from '@/components/chat/chat-page';

export const metadata = {
  title: 'Clyne AI — Your concierge',
};

export default function Page() {
  return (
    <Suspense fallback={<div style={{ padding: 40, fontFamily: 'var(--font-geist-sans)' }}>Loading…</div>}>
      <ChatPage />
    </Suspense>
  );
}
