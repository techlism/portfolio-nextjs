import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, List, Section, Summary, Table } from "components/legal";
import { neatsms } from "../neatsms-data";

// Plain-language policy based on publishing/privacy-policy.md in the NeatSMS repo.
// If the app starts doing anything new with data, update this page and `policyEffective` in neatsms-data.ts.

const description = "What NeatSMS does with your data, in plain words. Your messages stay on your phone.";

export const metadata: Metadata = {
  title: { absolute: "NeatSMS privacy policy" },
  description,
  alternates: { canonical: neatsms.privacyUrl },
  openGraph: { title: "NeatSMS privacy policy", description, url: neatsms.privacyUrl, type: "article" },
};

const Mail = () => (
  <a href={`mailto:${neatsms.supportEmail}`} className="text-blue-600 hover:underline dark:text-blue-400">
    {neatsms.supportEmail}
  </a>
);

export default function NeatSmsPrivacyPage() {
  return (
    <LegalPage
      title="NeatSMS privacy policy"
      meta={
        <>
          Last updated {neatsms.policyEffective} · {neatsms.developer} ·{" "}
          <Link href="/apps/neatsms" className="hover:underline">
            About NeatSMS
          </Link>
        </>
      }
    >
      <Summary>
        <strong>The short version:</strong> NeatSMS works on your phone. It has no account, no ads and no analytics,
        and we don't run a server that receives your messages or contacts. The one optional internet feature is
        explained below.
      </Summary>

      <Section id="on-your-phone" title="What the app uses, and where it stays">
        <p>To work as your SMS app, NeatSMS uses the following on your phone:</p>
        <List>
          <li>
            <strong>Your messages (SMS and MMS)</strong>, to show, send, receive, search and sort them into tabs. The
            app keeps a local copy and a search index so it opens and searches quickly.
          </li>
          <li>
            <strong>Your contacts</strong>, to show names and photos instead of numbers.
          </li>
          <li>
            <strong>Your corrections</strong>: when you move a message to another tab, the app remembers it on your
            phone to sort similar messages better.
          </li>
          <li>
            <strong>Settings, drafts, scheduled and starred messages.</strong>
          </li>
        </List>
        <p>All of this is processed and stored on your phone. NeatSMS doesn't send it to us or to anyone else.</p>
      </Section>

      <Section id="internet" title="The one optional internet feature: company logos">
        <p>
          A <em>Company logos</em> setting, off by default, downloads small logos for a fixed list of about 190
          company websites (such as banks and delivery services) that comes with the app. The logos come from Google's
          public website-icon service. The requests include only those website names, not your messages, contacts or
          phone number. As with any web request, Google can see your device's IP address. Turn the setting off and the
          app makes no such requests.
        </p>
      </Section>

      <Section id="others" title="Other services involved">
        <List>
          <li>Your mobile carrier delivers your SMS and MMS, as with any messaging app.</li>
          <li>
            Android's cloud backup (part of your Google account) includes only NeatSMS's settings. Messages and sorting
            data are excluded. A phone-to-phone transfer that you start yourself can copy everything.
          </li>
          <li>
            Export and import use a file in a place you choose. NeatSMS doesn't upload it.
          </li>
          <li>
            Google Play handles installs and updates under Google's own privacy policy.
          </li>
        </List>
      </Section>

      <Section id="permissions" title="Permissions">
        <Table
          head={["Permission", "Used for"]}
          rows={[
            ["SMS and MMS", "Showing, sending, receiving and sorting your messages."],
            ["Contacts", "Names and photos in your chats."],
            ["Phone state", "Choosing the right SIM on dual-SIM phones."],
            ["Phone calls", 'Only when you tap "Call" in a chat.'],
            ["Notifications", "Alerts for new messages and codes."],
            ["Alarms, run at startup", "Sending scheduled messages on time, also after a restart."],
            ["Internet", "Only the optional company logos."],
          ]}
        />
      </Section>

      <Section id="choices" title="Your choices">
        <List>
          <li>Deleting a chat or message in the app removes it.</li>
          <li>
            Clearing the app's storage or uninstalling NeatSMS removes the app's own data (search index, sorting data,
            settings). Your messages stay in Android's message store until you delete them.
          </li>
          <li>You can switch back to another SMS app at any time in your phone's settings.</li>
        </List>
      </Section>

      <Section id="children" title="Children">
        <p>NeatSMS isn't made for children under 13.</p>
      </Section>

      <Section id="changes" title="Changes">
        <p>
          If NeatSMS starts handling data differently, we'll update this page and the date at the top before the change
          ships.
        </p>
      </Section>

      <Section id="contact" title="Contact">
        <p>
          NeatSMS is made by {neatsms.developer}. Questions about privacy: <Mail />.
        </p>
      </Section>
    </LegalPage>
  );
}
