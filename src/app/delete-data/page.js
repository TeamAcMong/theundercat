import Link from 'next/link';
import { studioInfo } from '@/data/games';

export const metadata = {
  title: 'Delete Your Data',
  description: 'How to delete your Shroomkeep account and the data stored with it.',
};

export default function DeleteDataPage() {
  return (
    <>
      <header className="page-header">
        <h1 className="page-header__title neon-glow fade-in">Delete Your Data</h1>
        <Link href="/" className="page-header__back fade-in delay-2">
          ← Back to Home
        </Link>
      </header>

      <main className="page-main">
        <div className="content-box fade-in delay-3">
          <p>
            This page explains how to delete your account and data for{' '}
            <strong>Shroomkeep</strong> by The Under Cats.
          </p>

          <h2>1. Delete It in the Game</h2>
          <ul>
            <li>Open Shroomkeep and go to Home.</li>
            <li>Tap the level badge at the top left to open Player Info.</li>
            <li>Tap Delete account and confirm.</li>
          </ul>
          <p>
            This deletes your guest account, your cloud save and the save on
            your device. It cannot be undone.
          </p>

          <h2>2. Ask Us by Email</h2>
          <p>
            If you no longer have the game installed, or you want your
            leaderboard entry removed, email{' '}
            <a href={`mailto:${studioInfo.email}?subject=Shroomkeep%20data%20deletion`}>
              {studioInfo.email}
            </a>{' '}
            with the subject &quot;Shroomkeep data deletion&quot;. Include your
            player ID (shown in Player Info) or your display name, so we can
            find your account.
          </p>

          <h2>3. What Is Deleted</h2>
          <ul>
            <li>Your guest account and player ID.</li>
            <li>Your cloud save and game progress.</li>
            <li>Your display name, avatar and leaderboard entries.</li>
          </ul>

          <h2>4. What May Be Kept</h2>
          <ul>
            <li>
              Analytics events and crash reports already collected, which are
              kept for up to 14 months and are not used to identify you after
              your account is deleted.
            </li>
            <li>
              Purchase records held by the App Store or Google Play, which we
              do not control.
            </li>
          </ul>

          <p className="closing-text">
            More detail is in our <Link href="/policy">Policy</Link>.
          </p>
        </div>
      </main>
    </>
  );
}
