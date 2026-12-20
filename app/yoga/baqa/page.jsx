import { redirect } from 'next/navigation';

/** Legacy URL — Baqa al-Gharbiyye program removed from the public site. */
export default function Page() {
  redirect('/yoga');
}