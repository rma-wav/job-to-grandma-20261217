// Explain Your Job to Grandma in One Line
// Gate: entry.txt is UTF-8 text of 1-200 characters, not only whitespace.
// Judge: one sentence, at most 25 words, explaining a modern job so a
// grandma understands it and laughs. Plain words, an everyday comparison
// she already knows, original, economical, job recognisable at the end.
// RL one-liner rules: 75-110 chars, concrete anchor, deadpan twist in the
// last clause, no jargon, punchline is a judgement not an explanation.
//
// Candidate field: 24 lines across 5 families, drafted before selection.
//
// Family A - data, cloud and software jobs:
//  A1. Grandma, I'm a data analyst: I read a million receipts to tell
//      the boss the soup sells better when it is cold outside.
//  A2. Grandma, I'm a cloud engineer: I rent invisible shelves for
//      everyone's photos and panic when one of them wobbles.
//  A3. Grandma, I fix the shop's lights at 3 a.m. from my bed, except
//      the shop is inside everyone's phone.
//  A4. Grandma, I'm a guard for invisible doors: I stop burglars who
//      never leave their couch from stealing your photos.
//  A5. Grandma, I move one button an inch so millions of people stop
//      pressing the wrong thing and blaming themselves.
//
// Family B - social media and creator jobs:
//  B1. Grandma, I'm a social media manager: I get paid to argue with
//      strangers so a shoe company looks friendly.
//  B2. Grandma, I'm an influencer: companies pay me to hold their soap
//      and act surprised that it cleans things.
//  B3. Grandma, I film myself making toast for strangers, and somehow
//      the toaster company ends up paying my rent.
//  B4. Grandma, I take photos of my lunch for a living, but only the
//      lunches a restaurant paid me to eat.
//  B5. Grandma, I'm a streamer: strangers watch me play games badly
//      and send money when I lose with feeling.
//
// Family C - app, gig and remote jobs:
//  C1. Grandma, I'm a virtual assistant: I answer a boss I have never
//      met, from a kitchen he thinks is an office.
//  C2. Grandma, an app sends me to walk rich people's dogs, and the
//      dogs rate me better than my boss ever did.
//  C3. Grandma, I deliver groceries to people too busy to shop, then
//      buy my own dinner from the same app.
//  C4. Grandma, I'm a drone pilot: I fly a camera over roofs so
//      nobody has to climb a ladder to find a leak.
//  C5. Grandma, I rent out my spare room to strangers and call the
//      laundry I fold for them hospitality.
//
// Family D - AI-adjacent jobs:
//  D1. Grandma, I ask a robot questions politely until it does my
//      homework, and companies call that engineering.
//  D2. Grandma, I teach a robot manners by showing it ten thousand
//      wrong answers, like raising a toddler with a library card.
//  D3. Grandma, I'm an AI trainer: I correct a very fast parrot all
//      day so it stops saying embarrassing things in public.
//  D4. Grandma, I label photos of cats for a computer, so one day it
//      can pretend it always knew what a cat was.
//  D5. Grandma, I write instructions for a machine that reads faster
//      than me and still needs everything spelled out.
//
// Family E - modern care, coaching and advice jobs:
//  E1. Grandma, I'm a life coach: people pay for advice you give free
//      with soup, drink water and call your mother.
//  E2. Grandma, I'm a sleep coach for babies: tired parents pay me to
//      whisper shh in the right order at 3 a.m.
//  E3. Grandma, I'm a personal trainer on an app: I count to ten on
//      video while strangers in pyjamas pretend to lift things.
//  E4. Grandma, I'm a professional organiser: people pay me to throw
//      away their junk and label what is left in nice boxes.
//
// Scoring the shortlist on five axes (job clear / laugh on one read /
// grandma-relatable anchor / originality / economy), each out of 5:
//  A2 cloud shelves      5/4/4/4/5 = 22  clear, but "invisible shelves"
//                                        is the field's usual metaphor.
//  A4 invisible doors    4/4/5/4/4 = 21  burglars on a couch is vivid;
//                                        job title itself stays hidden.
//  B1 argue for shoes    5/5/4/4/5 = 23  sharp, though arguing online
//                                        is a well-worn complaint.
//  B2 surprised by soap  5/5/5/4/5 = 24  bathroom anchor, deadpan act.
//  E1 life coach soup    5/5/5/5/5 = 25  grandma is the unpaid original;
//                                        soup is her own kitchen table.
//
// Pairwise among the top five:
//  E1 vs B2: both land instantly; E1 wins because the joke flatters
//    grandma herself instead of only mocking the worker.
//  E1 vs B1: B1 is cynical about strangers; E1 gives grandma a role
//    and a warmer, bigger laugh she can repeat at bingo.
//  B2 vs B1: soap beats shoes, the surprise act is more visual.
//  B2 vs A2: soap beats shelves, no invisible anything to picture.
//  A2 vs A4: naming the job beats hiding it behind the metaphor.
//  Winner: E1, the life coach whose whole trade is grandma's free soup
//  advice. The job is named first, the comparison is her own kitchen,
//  and the last clause is the advice itself, so she gets the job and
//  the laugh in the same breath.
//
// Compression, three ways:
//  Long (128 chars, over the 110 target, "good money" and "bowl of"
//    only slow the punchline down):
//    Grandma, I'm a life coach: people pay me good money for advice
//    you give away free with a bowl of soup, drink water, call mother.
//  Short (63 chars, under target but voiceless: the actual advice,
//    which is the laugh, has been cut out):
//    Grandma, I'm a life coach: people pay for advice you give free.
//  Shipped (105 chars, 19 words): keeps the soup anchor, keeps both
//    pieces of advice, and the dash lets the last clause land deadpan
//    as a quotation of grandma herself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, I'm a life coach: people pay for advice you give free with soup — drink water, call your mother.";

// Gate validation before anything is written: 1-200 characters,
// not only whitespace, a single sentence of at most 25 words.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside gate 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const words = text.split(/\s+/).filter((w) => /[A-Za-z]/.test(w));
  if (words.length > 25) {
    throw new Error(`entry has ${words.length} words, over the 25 cap`);
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry has ${sentences.length} sentences, want 1`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outputDir}`);
