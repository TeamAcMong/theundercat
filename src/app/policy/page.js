import Link from 'next/link';
import { studioInfo } from '@/data/games';

export const metadata = {
  title: 'Policy',
  description: 'Policies for The Under Cats — our commitment to transparency and user protection.',
};

export default function PolicyPage() {
  return (
    <>
      <header className="page-header">
        <h1 className="page-header__title neon-glow fade-in">Policy</h1>
        <Link href="/" className="page-header__back fade-in delay-2">
          ← Back to Home
        </Link>
      </header>

      <main className="page-main">
        <div className="content-box fade-in delay-3">
          <p className="effective-date">
            <strong>Effective Date:</strong> 19/12/2026
          </p>

          <p>
            At <strong>The Under Cats</strong>, we are committed to providing a
            safe, transparent, and enjoyable experience for all our users. This
            page outlines our key policies and guidelines.
          </p>

          <h2>1. Privacy Policy</h2>
          <p>
            This section explains how we collect, use, and protect your data when
            you use our games.
          </p>

          <h3>1.1 Information We Collect</h3>
          <ul>
            <li>
              <strong>Device Information:</strong> Device type, OS, and
              identifiers (for ads and analytics).
            </li>
            <li>
              <strong>Usage Data:</strong> In-game interactions, crashes, time
              played, etc.
            </li>
            <li>
              <strong>Ad Data:</strong> Collected by the advertising SDK a game
              uses, to deliver ads and measure their performance.
            </li>
          </ul>

          <h3>1.2 How We Use Your Information</h3>
          <ul>
            <li>Improve gameplay experience and performance.</li>
            <li>Show ads through the advertising services listed below.</li>
            <li>Analyze usage via Google Firebase or Google Analytics.</li>
            <li>Find and fix crashes.</li>
          </ul>

          <h3>1.3 Third-Party Services</h3>
          <p>Depending on the game, our games may use services like:</p>
          <ul>
            <li>Google Firebase (Analytics, Crashlytics, Remote Config)</li>
            <li>Google AdMob</li>
            <li>Google Play Services</li>
            <li>Unity LevelPlay (ironSource) and Unity Ads</li>
            <li>Unity Gaming Services</li>
            <li>Meta (Facebook SDK, App Events)</li>
          </ul>
          <p>
            View their policies:{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Privacy Policy
            </a>
            ,{' '}
            <a
              href="https://unity.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Unity Privacy Policy
            </a>
            ,{' '}
            <a
              href="https://www.facebook.com/privacy/policy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Meta Privacy Policy
            </a>
          </p>

          <h3>1.4 Shroomkeep</h3>
          <p>
            Shroomkeep does not use Google AdMob. This is what the game
            collects and why:
          </p>
          <ul>
            <li>
              <strong>Guest account:</strong> on first launch the game creates
              a guest account with Unity Gaming Services. It has a player ID
              and needs no email, phone number or password.
            </li>
            <li>
              <strong>Game progress:</strong> your save is stored on your
              device and a copy is kept with Unity Cloud Save, so progress can
              be restored.
            </li>
            <li>
              <strong>Leaderboard:</strong> the display name and avatar you
              choose, your hero and your best scores are shown to other
              players on the leaderboards.
            </li>
            <li>
              <strong>Analytics:</strong> Google Firebase Analytics receives
              gameplay events (levels started and finished, tutorial steps,
              screens opened, purchases, in-game currency earned and spent),
              basic device information and your player ID.
            </li>
            <li>
              <strong>Crash reports:</strong> Google Firebase Crashlytics
              receives a report with device information and your player ID
              when the game crashes.
            </li>
            <li>
              <strong>Ads:</strong> rewarded video ads are optional and are
              served through Unity LevelPlay (ironSource) and Unity Ads. These
              services may use your device&apos;s advertising identifier. On
              iOS the identifier is only available if you allow tracking in
              the system prompt; if you decline, ads still work and are not
              personalized.
            </li>
            <li>
              <strong>Measuring our ads:</strong> the Meta (Facebook) SDK
              sends Meta the install and each launch of the game, level and
              tutorial progress, ad revenue and purchases (product and price),
              with basic device information and an anonymous ID the SDK
              creates. Your device&apos;s advertising identifier is included
              only where it is available; on iOS that means only if you allow
              tracking in the system prompt. Meta uses this to tell us which
              of our ads brought players to the game. The game does not use
              Facebook Login and never receives your Facebook profile.
            </li>
            <li>
              <strong>Purchases:</strong> payments are handled by the App
              Store or Google Play. We receive the product, price and a
              receipt to deliver what you bought. We never receive your card
              details.
            </li>
            <li>
              <strong>Reminders:</strong> notifications are scheduled on your
              device only, after you allow them. Nothing is sent to a server
              for them.
            </li>
          </ul>
          <p>
            We do not sell your data. Analytics event data is kept for up to
            14 months.
          </p>

          <h3>1.5 Your Choices in Europe (Shroomkeep)</h3>
          <p>
            If your phone is set to a country in the European Union, the
            European Economic Area, the United Kingdom or Switzerland,
            Shroomkeep asks on first launch whether you agree to two things:
          </p>
          <ul>
            <li>
              <strong>Personalized ads:</strong> Unity LevelPlay and Unity Ads
              may use your device&apos;s advertising identifier to choose the
              ads you see, and the Meta SDK measures which of our ads brought
              you to the game (see &quot;Measuring our ads&quot; above).
            </li>
            <li>
              <strong>Measuring the game:</strong> Google Firebase Analytics
              receives the gameplay events listed above so we can see how the
              game is played and improve it.
            </li>
          </ul>
          <p>
            You can accept both, decline both, or choose each one under
            &quot;Manage options&quot;. Declining changes nothing in the
            game: every level, reward and feature stays available. If you
            decline personalized ads, rewarded ads still play but are not
            personalized, and the Meta SDK is not started. If you decline
            measurement, Firebase Analytics does not collect events. Until
            you answer, neither is used.
          </p>
          <p>
            Crash reports (Google Firebase Crashlytics) are always sent,
            because we need them to keep the game working.
          </p>
          <p>
            You can change your answer at any time in Shroomkeep: Settings
            &gt; Privacy options. On iOS the system may also ask whether the
            game may track you; that question is separate, and the
            advertising identifier is only available if you allow both.
          </p>
          <p>
            You also have the right to access, correct, export or delete your
            data, and to complain to your local data protection authority.
            For any of these, email us at{' '}
            <a href={`mailto:${studioInfo.email}`}>{studioInfo.email}</a>.
          </p>

          <h3>1.6 Deleting Your Account and Data</h3>
          <p>
            In Shroomkeep: Home &gt; tap the level badge at the top left &gt;
            Player Info &gt; Delete account. This deletes your guest account,
            your cloud save and the save on your device. It cannot be undone.
          </p>
          <p>
            Your leaderboard entry may stay visible for a while after the
            account is deleted. To have it removed, or to request deletion
            when you no longer have the game installed, see{' '}
            <Link href="/delete-data">how to delete your data</Link> or email
            us at <a href={`mailto:${studioInfo.email}`}>{studioInfo.email}</a>.
          </p>

          <h3>1.7 Children&apos;s Privacy</h3>
          <p>
            We do not knowingly collect personal data from children under 13. If
            discovered, such data will be deleted immediately.
          </p>

          <h3>1.8 Your Consent</h3>
          <p>
            By using our games, you agree to this privacy policy. Where the
            law asks for your consent, as in the European countries listed in
            section 1.5, we ask for it in the game and only use your data for
            those purposes if you say yes.
          </p>

          <h2>2. User Conduct</h2>
          <p>
            We expect all users to engage with our games and services in a
            respectful and fair manner. Prohibited activities include:
          </p>
          <ul>
            <li>Cheating, hacking, or exploiting game mechanics</li>
            <li>Harassment or abusive behavior toward other users</li>
            <li>Attempting to disrupt or damage our services</li>
            <li>Sharing inappropriate or offensive content</li>
          </ul>
          <p>
            Violations may result in account suspension or permanent ban.
          </p>

          <h2>3. Content Ownership</h2>
          <p>
            All content within our games, including graphics, audio, code, and
            game mechanics, is the intellectual property of The Under Cats. Users
            may not copy, modify, distribute, or create derivative works without
            explicit permission.
          </p>

          <h2>4. In-Game Purchases</h2>
          <p>
            Some of our games may offer in-game purchases. All purchases are
            final and non-refundable unless required by law. Please review your
            purchase carefully before completing the transaction.
          </p>

          <h2>5. Cookies and Tracking</h2>
          <p>
            Our website and games use cookies and similar technologies for
            analytics and advertising purposes. These may include:
          </p>
          <ul>
            <li>Google Analytics for usage tracking</li>
            <li>Advertising services (Google AdMob, Unity LevelPlay) for advertisements</li>
            <li>Meta App Events for measuring our advertising</li>
            <li>Firebase for performance monitoring</li>
          </ul>
          <p>
            You can manage cookie preferences through your browser settings or
            device privacy settings.
          </p>

          <h2>6. Service Availability</h2>
          <p>
            We strive to maintain continuous service availability, but we cannot
            guarantee uninterrupted access. We reserve the right to modify,
            suspend, or discontinue any aspect of our games or services at any
            time without prior notice.
          </p>

          <h2>7. Updates and Changes</h2>
          <p>
            We may update these policies from time to time to reflect changes in
            our practices or legal requirements. Continued use of our services
            after changes are posted constitutes acceptance of the updated
            policies.
          </p>

          <h2>8. Dispute Resolution</h2>
          <p>
            If you have any concerns or disputes regarding our services, please
            contact us first so we can work toward a resolution. We are committed
            to addressing user concerns fairly and promptly.
          </p>

          <h2>9. Contact Us</h2>
          <p>
            For questions, concerns, or feedback regarding these policies, please
            reach out to us at:{' '}
            <a href={`mailto:${studioInfo.email}`}>{studioInfo.email}</a>
          </p>

          <p className="closing-text">
            Thank you for being part of The Under Cats community! 🐱
          </p>
        </div>
      </main>
    </>
  );
}
