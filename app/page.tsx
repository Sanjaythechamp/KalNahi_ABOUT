import { Download, Globe } from 'lucide-react';
import Hero from './Hero';
import Story from './Story';
import Nav from './Nav';
import { Player } from './Player';
import { APP, BASE } from './site';
import s from './about.module.css';

// The public page that says what kalNahi is, how to use it and where to get the Android app.
// The app itself runs elsewhere: every link into it goes to APP.
// The Android app is a file this site serves itself, from the public folder, so the button always downloads it.
const APK = BASE + '/kalNahi-AI.apk';
const APK_FACTS = 'Android app, version 1.1, 4.7 MB';

// Shared links need the full address of the picture. Vercel tells the build which address the project has.
// GitHub Pages does the same through SITE_ORIGIN, set by the workflow that publishes there.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = process.env.SITE_ORIGIN || (host ? 'https://' + host : '');

export const metadata = {
  ...(origin ? { metadataBase: new URL(origin + BASE + '/') } : {}),
  title: 'kalNahi AI · Kal nahi. Aaj.',
  description:
    'An assistant for the things you keep putting off. Say what you need to do, check the plan, and kalNahi rings your phone when it is time. Download the Android app.',
};

const petals = [
  'M18 39C-3 36-3 12 13 3c7-4 13 4 8 11Q9 29 18 39',
  'M9 32Q15 9 32 6c10-1 10 12-1 15Q16 24 9 32',
  'M13 30Q25 18 35 29c6 8-4 13-11 8Z',
];
function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg className={s.mark} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      {petals.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

const promises = [
  [
    'Say it the way you talk.',
    'English, Hindi or both in one sentence. One request can hold a task, an email and a calendar block.',
  ],
  [
    'Ask it a question.',
    'Chat is a conversation too. Ask for advice, an explanation or help with wording and kalNahi answers. Ask for something to be done and it prepares a plan.',
  ],
  [
    'Check the plan before it is saved.',
    'kalNahi shows every action it wants to create. Change or remove any of them first.',
  ],
  [
    'Your phone rings when it is time.',
    'Not a quiet notification. A call you answer, snooze or decline, and you can talk the task through.',
  ],
  ['Nothing is sent without you.', 'Emails stay as drafts. You read the exact words and press send yourself.'],
];

const said = [
  'Push the release branch at 5 PM',
  'Priyanshu ko follow-up bhejo',
  'Review the pull request before standup',
  'Kal shaam 3 baje 30 minutes block karo',
  'Deploy ke baad logs check karo',
  'Pay the electricity bill',
  'Renew the domain before Friday',
  'Call the plumber at 6 PM',
];

// What the Android app's "Phone alerts" check reads from the phone. The third line is shown failing, as an example.
const phoneChecks = [
  'Notifications are allowed',
  'Calls may ring and pop up',
  'Battery saving can stop reminders while the app is closed',
  'The call may show over the lock screen',
  'Alarms fire on time',
];
const alertSteps = [
  [
    'Open Settings in the app',
    'Phone alerts is the first thing there. kalNahi reads five settings from your phone and shows each one with a ✓ or a ✕.',
  ],
  [
    'Press Fix beside every ✕',
    'kalNahi opens the exact phone setting that is in the way. Turn it on and come back: the line changes to ✓ by itself.',
  ],
  [
    'Turn on Autostart if kalNahi asks',
    'Xiaomi, Redmi, Poco, Oppo, Realme, Vivo and OnePlus phones stop closed apps. On these, kalNahi adds a line with an Open button that takes you to the right page.',
  ],
  [
    'Press Test a call',
    'Close the app and lock the phone. A reminder comes in 15 seconds and a call in 30. If both arrive, you are set.',
  ],
];
// Settings → kalNahi calls. The value shown is the one the app starts with.
const callSettings = [
  ['Call me after', '1 minute', 'The wait between the reminder and the call. From 1 to 15 minutes.'],
  ['Ring for', '30 seconds', 'How long one call rings before it stops. From 15 to 60 seconds.'],
  ['Call again after', '10 minutes', 'The wait before the next call when you do not answer. From 2 to 30 minutes.'],
  ['Call up to', '3 times', 'How many calls one reminder gets before kalNahi gives up. From 1 to 5.'],
];

// Four people and what each one says to kalNahi.
const people = [
  [
    'A developer',
    ['Push the release branch at 5 PM', 'Review the pull request before standup', 'Deploy ke baad logs check karo'],
  ],
  [
    'Someone running a home',
    ['Pay the electricity bill', 'Call the plumber at 6 PM', 'RO service Saturday ko book karo'],
  ],
  [
    'A freelancer',
    ['Send the December invoice at 10 AM', 'Priyanshu ko follow-up bhejo', 'Renew the domain before Friday'],
  ],
  [
    'A student',
    ['Submit the assignment by 9 PM', 'Kal shaam 3 baje 30 minutes block karo', 'Fees ki last date yaad dilao'],
  ],
] as const;

// What leaves the phone, and what does not. Each line is how the app behaves today.
const shared = [
  [
    'Emails wait for you.',
    'kalNahi writes a draft. Nothing is sent until you read it and press send. It does not scan your inbox.',
  ],
  [
    'Your voice is sent only when you speak.',
    'A recording or a document goes to Sarvam, the AI service kalNahi uses, when you use that tool. Not before.',
  ],
  [
    'A call knows your tasks, not your people.',
    'During a call the titles, dates and statuses of your items go to Sarvam so it can answer you. Contacts, recipients and message text do not.',
  ],
  [
    'Usage is counted, not read.',
    'The server keeps how many AI requests an account made and what they cost. It keeps none of the words, audio or documents in them.',
  ],
];

const questions = [
  [
    'Does it work on iPhone or a computer?',
    'Yes, in the browser. Open kalNahi, sign in and use it the same way. The difference is that a browser can ring only while the kalNahi tab is open. The Android app rings while it is closed.',
  ],
  [
    'Can I just talk to kalNahi and ask it things?',
    'Yes. Open the Chat tab and type or speak. A question gets an answer in the language you chose; a request such as “remind me at 6 PM” gets a plan to check. On a call you can also ask what else is on your list.',
  ],
  [
    'Why is it not on the Play Store?',
    'The pilot is small, so the app is shared as a file from this page. That is why your phone asks once for permission to install it.',
  ],
  [
    'Which languages can I use?',
    'English, Hindi and Hinglish. You can mix them in one sentence, typed or spoken, and choose which one kalNahi answers in.',
  ],
  [
    'What happens if I miss the call?',
    'kalNahi calls again after 10 minutes, up to 3 times, and then marks the task “No answer”. You can change both numbers in Settings. A reminder more than an hour old no longer rings.',
  ],
  [
    'How do I get an account?',
    'Enter your email in the app and type the 6-digit code it sends you. The account then waits for the kalNahi team to approve it. The app shows “Waiting for approval” until then.',
  ],
];

const install = [
  [
    'Download the app file',
    'Open this page on your Android phone and press Download for Android. The file is called kalNahi-AI.apk.',
  ],
  [
    'Allow the install',
    'Open the file. Android asks if your browser may install apps: choose Settings, turn on Allow from this source, go back and press Install.',
  ],
  [
    'Sign in with your email',
    'Open kalNahi and enter your email address. A 6-digit code arrives in your inbox. There is no password.',
  ],
];

export default function Page() {
  return (
    <div className={s.page}>
      <Nav apk={APK} mark={<Mark />} />
      <main id="top">
        <Hero
          apk={APK}
          facts={APK_FACTS}
          brand={
            <a className={s.brand} href="#top" aria-label="kalNahi AI, top of page">
              <Mark />
              <span>kalNahi</span>
            </a>
          }
        />

        <div className={s.said} aria-hidden="true">
          <div className={s.saidTrack}>
            {[0, 1].map((copy) => (
              <p key={copy}>
                {said.map((line) => (
                  <span key={line}>
                    {line}
                    <Mark size={34} />
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>

        <section className={s.what} id="what">
          <h2 className={s.heading}>What kalNahi does</h2>
          <p className={s.intro}>
            The name means “not tomorrow”. You hand over the errands, emails and calls you would otherwise postpone, and
            kalNahi keeps them in front of you until they are done.
          </p>
          <ul className={s.promises}>
            {promises.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.watch} id="demo">
          <div>
            <h2 className={s.heading}>Watch the demo</h2>
            <p className={s.intro}>
              One minute, nine steps: from saying a task to kalNahi calling you about it. Press Play, or step through
              at your own speed.
            </p>
          </div>
          <div className={'demo ' + s.player}>
            <Player auto={false} />
          </div>
        </section>

        <section className={s.how} id="how">
          <h2 className={s.heading}>How to use it</h2>
          <Story />
          <p className={s.more}>
            Every screen is explained in the <a href={APP + '/guide'}>app guide</a>.
          </p>
        </section>

        <section className={s.who} id="who">
          <h2 className={s.heading}>Who it is for</h2>
          <p className={s.intro}>Anyone with things they mean to do and keep moving to tomorrow.</p>
          <ul className={s.people}>
            {people.map(([who, lines]) => (
              <li key={who}>
                <h3>{who}</h3>
                {lines.map((line) => (
                  <p key={line}>
                    <Mark size={18} />
                    {line}
                  </p>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section className={s.who} id="privacy">
          <h2 className={s.heading}>What kalNahi shares</h2>
          <p className={s.intro}>
            You are installing an app from outside the Play Store, so here is exactly what leaves your phone.
          </p>
          <ul className={s.promises}>
            {shared.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.get} id="get">
          <div className={s.getGlow} aria-hidden="true" />
          <div className={s.getIn}>
            <div className={s.getHead}>
              <h2 className={s.heading}>Get kalNahi on your phone</h2>
              <p>
                The Android app adds what a browser tab cannot: reminders and calls that ring while kalNahi is closed or
                the phone is locked.
              </p>
              <div className={s.getButtons}>
                <a className={s.primary + ' ' + s.onDark} href={APK} download>
                  <Download size={20} aria-hidden="true" />
                  Download for Android
                </a>
                <a className={s.browser} href={APP}>
                  <Globe size={19} aria-hidden="true" />
                  Use it in your browser
                </a>
              </div>
              <p className={s.facts}>
                {APK_FACTS}. It is not on the Play Store yet, so the phone asks you to allow the install once. No
                Android phone? kalNahi works in any browser at <a href={APP}>{APP.replace('https://', '')}</a>, and rings
                while its tab is open.
              </p>
            </div>
            <ol className={s.install}>
              {install.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.ready} id="ring">
          <h2 className={s.heading}>Make sure it rings</h2>
          <p className={s.intro}>
            Android can quietly hold an app back: blocked notifications, battery saving, a locked screen. You do not
            have to hunt through the phone’s settings. kalNahi checks them, tells you what is wrong and takes you to the
            fix.
          </p>

          <div className={s.readyGrid}>
            <div>
              <h3 className={s.sub}>Enable alerts</h3>
              <ol className={s.install}>
                {alertSteps.map(([title, text]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
              <p className={s.more}>
                In a browser there is no check to run. Open Settings, press Enable alerts for this tab and keep the tab
                open: kalNahi rings there.
              </p>
            </div>
            <figure
              className={s.check}
              role="img"
              aria-label="The Phone alerts check in the app: four settings are fine, battery saving is not and has a Fix button, and a Test a call button sits below"
            >
              <strong>Phone alerts</strong>
              <small>Reminders and calls while kalNahi is closed or the phone is locked.</small>
              <ul>
                {phoneChecks.map((line, n) => (
                  <li key={line} className={n === 2 ? s.bad : undefined}>
                    <span>{line}</span>
                    {n === 2 && <b>Fix</b>}
                  </li>
                ))}
              </ul>
              <span className={s.checkTest}>Test a call</span>
            </figure>
          </div>

          <h3 className={s.sub}>Set up the ring</h3>
          <p className={s.intro}>
            Anything with a date and a time has a “Call me if I miss this” switch, and it starts on. How kalNahi calls
            is yours to set, under kalNahi calls in Settings.
          </p>
          <ul className={s.dials}>
            {callSettings.map(([name, value, text]) => (
              <li key={name}>
                <span>{name}</span>
                <strong>{value}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className={s.more}>
            kalNahi stops calling once the task is done, moved or answered, and one call never interrupts another.
          </p>
        </section>

        <section className={s.faq} id="questions">
          <h2 className={s.heading}>Questions</h2>
          <div className={s.asked}>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className={s.foot}>
        <span className={s.brand}>
          <Mark />
          <span>kalNahi</span>
        </span>
        <p>Kal nahi. Aaj.</p>
        <nav aria-label="More">
          <a href={APP}>Open kalNahi</a>
          <a href={APP + '/guide'}>App guide</a>
        </nav>
      </footer>
    </div>
  );
}
