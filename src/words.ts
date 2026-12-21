type T = string | number;

const en = {
  title: 'First two weeks',
  sub: 'Registering your address after a move to Germany',
  movedIn: 'Moved in on',
  citizenship: 'Citizenship',
  cit: { de: 'German', eu: 'Other EU country', other: 'Outside the EU' },
  bundId: 'I have a BundID account and an ID card with the online function',
  fromAbroad: 'I moved here from abroad',
  days: (n: number) => n >= 0 ? `${n} days to register` : `${-n} days late`,
  by: (date: T) => `Due by ${date}`,
  safe: 'Appointment booked in time. You are fine.',
  late: 'The deadline has passed. Book an appointment now and say why at the counter.',
  pathIn: 'In person, at a Bürgeramt',
  pathOnline: 'Online, with your BundID',
  whyIn: 'Online registration is only for adults with German or EU citizenship who moved within Germany, with an ID card that has the online function and a BundID account.',
  whyOnline: 'You can do it from home. Keep your ID card and the landlord confirmation at hand.',
  steps: {
    landlord: ['Landlord confirmation', 'The Wohnungsgeberbestätigung. Your landlord has to give it to you within two weeks. You cannot register without it.'],
    form: ['Registration form', 'The Anmeldeformular, filled in for everyone who moved in.'],
    appointment: ['Appointment', 'Book a slot at any Bürgeramt in the city.'],
    online: ['Register online', 'Sign in with your BundID and send the form.'],
    registered: ['Registration certificate', 'The Meldebestätigung you get at the end. Keep it: banks and employers ask for it.']
  },
  asked: 'Asked',
  received: 'Received',
  showMessage: 'Message for your landlord',
  hideMessage: 'Hide message',
  messageNote: 'In German, because that is what your landlord will expect.',
  copy: 'Copy', copied: 'Copied', copyFailed: 'Copying did not work here. Select the text and copy it.',
  markReceived: 'I have it',
  filled: 'I filled it in',
  slots: 'Free slots',
  book: 'Book',
  booked: (date: T, place: T) => `Booked: ${date}, ${place}`,
  gotIt: 'I am registered',
  bring: 'Bring to the appointment',
  bringList: ['Passport', 'Landlord confirmation', 'Registration form'],
  after: 'After you register',
  taxId: (date: T) => `Your tax ID (Steuer-ID) comes by post. If it has not arrived by ${date}, ask the Federal Central Tax Office for it.`,
  done: 'Done'
};

export type Words = typeof en;

const de: Words = {
  title: 'Die ersten zwei Wochen',
  sub: 'Die Wohnung anmelden nach dem Umzug nach Deutschland',
  movedIn: 'Eingezogen am',
  citizenship: 'Staatsangehörigkeit',
  cit: { de: 'Deutsch', eu: 'Anderes EU-Land', other: 'Außerhalb der EU' },
  bundId: 'Ich habe ein BundID-Konto und einen Ausweis mit Online-Funktion',
  fromAbroad: 'Ich bin aus dem Ausland zugezogen',
  days: (n: number) => n >= 0 ? `Noch ${n} Tage für die Anmeldung` : `${-n} Tage zu spät`,
  by: (date: T) => `Fällig am ${date}`,
  safe: 'Termin rechtzeitig gebucht. Alles in Ordnung.',
  late: 'Die Frist ist vorbei. Buchen Sie jetzt einen Termin und erklären Sie den Grund am Schalter.',
  pathIn: 'Vor Ort, im Bürgeramt',
  pathOnline: 'Online, mit Ihrer BundID',
  whyIn: 'Online anmelden können nur Volljährige mit deutscher oder EU-Staatsangehörigkeit, die innerhalb Deutschlands umziehen, mit Online-Ausweis und BundID-Konto.',
  whyOnline: 'Das geht von zu Hause. Halten Sie Ausweis und Wohnungsgeberbestätigung bereit.',
  steps: {
    landlord: ['Wohnungsgeberbestätigung', 'Ihr Vermieter muss sie Ihnen innerhalb von zwei Wochen geben. Ohne sie geht die Anmeldung nicht.'],
    form: ['Anmeldeformular', 'Ausgefüllt für alle, die eingezogen sind.'],
    appointment: ['Termin', 'Buchen Sie einen Termin in einem beliebigen Bürgeramt der Stadt.'],
    online: ['Online anmelden', 'Mit der BundID einloggen und das Formular senden.'],
    registered: ['Meldebestätigung', 'Die bekommen Sie am Ende. Gut aufheben: Banken und Arbeitgeber fragen danach.']
  },
  asked: 'Angefragt',
  received: 'Erhalten',
  showMessage: 'Nachricht an den Vermieter',
  hideMessage: 'Nachricht ausblenden',
  messageNote: 'Auf Deutsch, so wie Ihr Vermieter es erwartet.',
  copy: 'Kopieren', copied: 'Kopiert', copyFailed: 'Kopieren hat hier nicht geklappt. Text markieren und kopieren.',
  markReceived: 'Ich habe sie',
  filled: 'Ich habe es ausgefüllt',
  slots: 'Freie Termine',
  book: 'Buchen',
  booked: (date: T, place: T) => `Gebucht: ${date}, ${place}`,
  gotIt: 'Ich bin angemeldet',
  bring: 'Zum Termin mitbringen',
  bringList: ['Reisepass', 'Wohnungsgeberbestätigung', 'Anmeldeformular'],
  after: 'Nach der Anmeldung',
  taxId: (date: T) => `Ihre Steuer-ID kommt per Post. Wenn sie bis ${date} nicht da ist, fragen Sie beim Bundeszentralamt für Steuern nach.`,
  done: 'Erledigt'
};

export const words = { en, de };
export type Lang = keyof typeof words;

export const letter = (name: string, address: string, moveIn: string) => `Sehr geehrte Damen und Herren,

ich bin am ${moveIn} in die Wohnung ${address} eingezogen. Für die Anmeldung beim Bürgeramt brauche ich die Wohnungsgeberbestätigung nach § 19 Bundesmeldegesetz.

Könnten Sie sie mir bitte als PDF schicken?

Vielen Dank und freundliche Grüße
${name}`;
