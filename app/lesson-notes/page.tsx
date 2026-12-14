'use client';

import { useState } from 'react';
import Header from '@/app/components/Header';

const tableOfContents = [
  { id: 'part-1', title: 'Part 1: The Novel at a Glance' },
  { id: 'part-2', title: 'Part 2: Chapter-by-Chapter Lesson Notes' },
  { id: 'part-3', title: 'Part 3: Characters' },
  { id: 'part-4', title: 'Part 4: Themes and Lessons' },
  { id: 'part-5', title: 'Part 5: Style, Language and Vocabulary' },
  { id: 'part-6', title: 'Part 6: Facts to Memorise' },
  { id: 'part-7', title: 'Part 7: Practice Questions' },
  { id: 'part-8', title: 'Part 8: Answer Key' },
];

export default function LessonNotesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-virtue-cream">
      <Header />

      {/* Page Header */}
      <div className="bg-virtue-brown text-virtue-cream py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <p className="text-virtue-orange text-sm font-bold uppercase tracking-wider mb-2">JAMB UTME 2027 • Use of English</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Wounds to Wings</h1>
          <p className="text-virtue-cream/80 italic">A Journey of Reclamation and Rise — by Samuel Adekoya</p>
          <p className="text-virtue-cream/70 text-sm mt-3">Comprehensive Lesson Notes, Chapter Quizzes and Mock Test</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 py-8 px-4">
        {/* Sidebar TOC */}
        <aside className="lg:w-72 flex-shrink-0">
          {/* Mobile toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden w-full bg-virtue-brown text-virtue-cream py-3 rounded-lg font-semibold mb-4 flex items-center justify-center gap-2"
          >
            {sidebarOpen ? '✕ Close Contents' : '📖 Table of Contents'}
          </button>

          <div className={`${sidebarOpen ? 'block' : 'hidden'} lg:block bg-white rounded-xl shadow-sm border border-virtue-orange/10 p-5 lg:sticky lg:top-24`}>
            <h2 className="font-bold text-virtue-brown mb-3 text-sm uppercase tracking-wide">Contents</h2>
            <nav className="space-y-1">
              {tableOfContents.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="block w-full text-left text-sm text-virtue-brown/80 hover:text-virtue-orange hover:bg-virtue-cream rounded px-3 py-2 transition-colors"
                >
                  {item.title}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-white rounded-xl shadow-sm border border-virtue-orange/10 p-6 md:p-10 prose prose-virtue max-w-none">
          <div className="text-virtue-brown space-y-12">

            {/* ============ PART 1 ============ */}
            <section id="part-1" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-virtue-brown border-b-2 border-virtue-orange pb-2 mb-6">Part 1: The Novel at a Glance</h2>

              <h3 className="text-xl font-semibold text-virtue-brown mt-6 mb-3">About the book and author</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <tbody>
                    <tr className="border-b border-virtue-orange/20"><td className="font-bold py-2 pr-4 text-virtue-brown w-40">Title</td><td className="py-2">Wounds to Wings: A Journey of Reclamation and Rise</td></tr>
                    <tr className="border-b border-virtue-orange/20"><td className="font-bold py-2 pr-4 text-virtue-brown">Author</td><td className="py-2">Samuel Adekoya (Ebunoluwa), a writer and registered nurse; this is his debut book</td></tr>
                    <tr className="border-b border-virtue-orange/20"><td className="font-bold py-2 pr-4 text-virtue-brown">Author's education</td><td className="py-2">Molusi College, Ijebu-Igbo, Ogun State; FCT College of Nursing Sciences, Gwagwalada</td></tr>
                    <tr className="border-b border-virtue-orange/20"><td className="font-bold py-2 pr-4 text-virtue-brown">Publisher</td><td className="py-2">Centurion Communication, Agege, Lagos</td></tr>
                    <tr className="border-b border-virtue-orange/20"><td className="font-bold py-2 pr-4 text-virtue-brown">Form</td><td className="py-2">Novel (prose fiction) in eleven chapters</td></tr>
                    <tr><td className="font-bold py-2 pr-4 text-virtue-brown">Narrator</td><td className="py-2">Ade Deji, speaking in the first person and looking back on his life</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">Meaning of the title</h3>
              <p className="mb-3"><strong>Wounds</strong> are Ade's pains: the loss of both parents, maltreatment, false accusation, homelessness and danger. <strong>Wings</strong> are the strength, skill and purpose that lift him above them. <strong>Reclamation</strong> means taking back what was nearly lost: his dream, his dignity and his family bond. <strong>Rise</strong> means his progress from street hawker to ophthalmologist and hospital founder.</p>
              <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Mr Fredrick gives the key to the title:</strong> a person still telling a story through wounds remains trapped and earns pity, while a person telling it through scars (healed wounds) inspires others.</p>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">Summary of the whole story</h3>
              <p>Ade Deji scores eight As and one B in WAEC. On a trip to the zoo to celebrate, his father has a seizure and later dies. Ade moves in with his only uncle, Uncle Deji, and his wife. After a year of house chores he learns graphic design, but his aunt spends his wages on foodstuff, he is pulled out of training and becomes a street hawker. His cousin Simi links him with Mr Fredrick, who teaches him discipline and gives him a Nokia phone. Cocaine is said to be found in Ade's bag and he is thrown out. He refuses to join his old friend Jerry's robbery gang, escapes, and by chance records a man's confession outside a hotel. Mr Nagoma, driver to the hotel owner, takes him in. In court, Ade's recording frees Mrs Bunmi, who adopts and educates him. He becomes an ophthalmologist and builds a hospital. On a prison visit he counsels an addict, Jimmy, and finds Jerry. Finally he restores the sight of the aunt who threw him out, and forgives her.</p>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">The plot chain (cause and effect)</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Stage</th><th className="border border-virtue-orange/30 p-2 text-left">Event</th><th className="border border-virtue-orange/30 p-2 text-left">What it leads to</th></tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">1. Exposition</td><td className="border border-virtue-orange/30 p-2">WAEC success and a father's promise to fund medicine</td><td className="border border-virtue-orange/30 p-2">Hope is established</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">2. Trigger</td><td className="border border-virtue-orange/30 p-2">Father's seizure and death</td><td className="border border-virtue-orange/30 p-2">Ade moves to Uncle Deji's home</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">3. Rising action</td><td className="border border-virtue-orange/30 p-2">Chores, design training, lost wages, hawking</td><td className="border border-virtue-orange/30 p-2">The dream is nearly buried</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">4. Guidance</td><td className="border border-virtue-orange/30 p-2">Meeting Mr Fredrick</td><td className="border border-virtue-orange/30 p-2">New discipline; the Nokia phone</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">5. Crisis</td><td className="border border-virtue-orange/30 p-2">Cocaine allegation and eviction</td><td className="border border-virtue-orange/30 p-2">Homelessness; Jerry's offer</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">6. Turning point</td><td className="border border-virtue-orange/30 p-2">The accidental recording</td><td className="border border-virtue-orange/30 p-2">Testimony that frees Mrs Bunmi</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">7. Restoration</td><td className="border border-virtue-orange/30 p-2">Adoption and education</td><td className="border border-virtue-orange/30 p-2">Ophthalmologist and hospital owner</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">8. Climax of reconciliation</td><td className="border border-virtue-orange/30 p-2">Surgery on Mrs Deji</td><td className="border border-virtue-orange/30 p-2">Apology, forgiveness, family healed</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">Structure and setting</h3>
              <p>The story moves mostly in time order, with flashbacks (the friendship with Jerry, talks with Dad, the drummer, how his parents met). It is set in contemporary Nigeria, mainly in a Yoruba south-western environment.</p>
              <div className="overflow-x-auto mt-3">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Setting</th><th className="border border-virtue-orange/30 p-2 text-left">What happens there</th></tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Road to the zoo and hospital</td><td className="border border-virtue-orange/30 p-2">Father's seizure and death</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Uncle Deji's house</td><td className="border border-virtue-orange/30 p-2">Welcome, hardship, allegation and eviction</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mr Gideon's training place</td><td className="border border-virtue-orange/30 p-2">Graphic design; friendship with Amaka</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mrs Deji's shop and office</td><td className="border border-virtue-orange/30 p-2">Ade works for wages and receives the receipt</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Busy streets</td><td className="border border-virtue-orange/30 p-2">Hawking; later, the reunion with Simi</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mr Fredrick's library</td><td className="border border-virtue-orange/30 p-2">Lessons on time, goals and reasons</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">The Pathfinder Orphanage</td><td className="border border-virtue-orange/30 p-2">Ade remembers how his parents met</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Jerry's house</td><td className="border border-virtue-orange/30 p-2">Robbery offer and gun threat</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Hotel gate</td><td className="border border-virtue-orange/30 p-2">Recording; meeting Mr Nagoma</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Courtroom</td><td className="border border-virtue-orange/30 p-2">Trial of Mrs Bunmi</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mrs Bunmi's house</td><td className="border border-virtue-orange/30 p-2">Thanksgiving gathering and adoption</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Prison</td><td className="border border-virtue-orange/30 p-2">Jimmy and Jerry</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Ade's hospital</td><td className="border border-virtue-orange/30 p-2">Surgery and reconciliation</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ============ PART 2 ============ */}
            <section id="part-2" className="scroll-mt-24 pt-8 border-t-2 border-virtue-orange/20">
              <h2 className="text-2xl font-bold text-virtue-brown border-b-2 border-virtue-orange pb-2 mb-6">Part 2: Chapter-by-Chapter Lesson Notes</h2>

              {/* Chapter 1 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 1: Reality Check</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Students should be able to narrate the zoo incident, explain Dad's idea of true success, and retell the parable of Ara and Agbara.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>The novel opens with a cry that someone is choking, at the Accident and Emergency Unit. It is a Monday morning. Ade, his father and Uncle Deji had set out for the zoo.</li>
                  <li>The trip is Dad's reward for Ade's WAEC result: eight As and one B out of nine subjects.</li>
                  <li>Dad has a seizure while driving. Uncle Deji grabs the wheel, parks, changes seats and speeds to the hospital. Nurses try an upthrust and CPR.</li>
                  <li>Flashback: Ade and Jerry discuss money and success. Jerry is attracted by quick wealth and fame; Ade argues that passion and legitimate work matter more and that our actions affect the next generation.</li>
                  <li>Jerry became Ade's friend after Ade paid for a doughnut Jerry had already bitten before finding his money was gone.</li>
                  <li>Jerry fears failing at a talent hunt. Dad, in his early 50s, joins the talk.</li>
                </ol>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">Dad's lessons</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>Failure is not the opposite of success; it occurs on the road to it and tests determination.</li>
                  <li>True success is measured by how much of one's potential is used, not by how many people one beats. A person with 60% potential who scores 60 has done as well as one with 70% potential who scores 70, and better than that person if the latter scores only 65.</li>
                  <li>Learn from others instead of envying them. Be disciplined and break big goals into small units.</li>
                  <li>He cites Napoleon Hill (make the most of today), Picasso (excel as yourself) and Warren Buffett (discipline over cleverness).</li>
                </ol>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">The parable of Ara and Agbara</h4>
                <p className="mb-3 text-virtue-brown/90">Two men have ten days to move ten blocks. Ara moves one a day. Agbara trusts his strength, goes to the gym and starts on the ninth day with five blocks. Ara finishes in time and is rewarded; Agbara's strength fails halfway and he arrives after the consultant has left. A second contractor then offers double pay to move two blocks. Ara kindly leaves it for Agbara, who is too exhausted, so Ara does it and earns again. The blocks stand for goals broken into daily steps.</p>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> consistent discipline beats last-minute effort. Preparation today opens opportunities tomorrow.</p>
              </div>

              {/* Chapter 2 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 2: Fragility</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Explain Ade's grief, the cause of his father's death and the origin of his ambition.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>Uncle Deji breaks the news that the doctors could not save Dad. Ade stops him from phoning his wife, as if telling someone would make the death real.</li>
                  <li>Others in the waiting area console them. Ade sees kindness among strangers.</li>
                  <li>He watches the covered body wheeled to the morgue and wonders whether Dad would have lived if he had not asked for the excursion.</li>
                  <li>Visitors fill the house that evening. Burial is set for the next day.</li>
                  <li>Flashback: Dad playfully calls Ade "Doctor", poses as his patient and asks for his licence. He says the title is earned through years of learning.</li>
                  <li>Ophthalmology attracted Ade because of his curiosity about optics and light and his eye for detail. A gifted drummer at a talent hunt hosted by Dad's company (where Dad was a secretary) strengthened the desire. Ade learns that the drummer is blind; he was not born so, but his eye illness was not diagnosed early.</li>
                  <li>Dad had promised to sell his car and trek, if necessary, to pay for Ade's education.</li>
                  <li>Ade's mother, raised in an orphanage, is already dead. Uncle Deji is Dad's only sibling, so Ade joins his family.</li>
                  <li>Ade is about two years older than David (about 15). Simi is 11 and has just finished JSS2.</li>
                  <li>Autopsy note: death resulted from asphyxia due to laryngospasm-induced airway obstruction, with no adequate medical attention within 30 minutes.</li>
                </ol>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> life is fragile. Loss can raise the price of a dream without cancelling it.</p>
              </div>

              {/* Chapter 3 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 3: The Tides</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Trace Ade's fall from welcomed nephew to street hawker and explain the laptop episode.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>Mrs Deji welcomes Ade warmly in Yoruba. Simi takes his bag and prepares his room.</li>
                  <li>Mrs Deji, a lawyer with a wholesale drinks business, earns more than her husband, a small-scale businessman, and dominates the home.</li>
                  <li>After about a year of chores, and before Uncle Deji's nine-month business trip, Ade is asked to work or learn a skill. He first leans towards working, then chooses graphic design for independence, its link with colour and light, and its usefulness to businesses.</li>
                  <li>His boss, Mr Gideon, leads a team of seven. Amaka, a fellow trainee waiting for admission to study Nursing, shares her textbooks with him.</li>
                  <li>After about two months he needs a laptop. He leaves training for two months to work in Mrs Deji's shop for ₦30,000.</li>
                  <li>He chooses the ₦50,000 used laptop. He sells drinks after closing with the permission of the manager, Mr Moses.</li>
                  <li>Mr Fredrick, a customer, promises ₦5,000. Mr Gideon adds the last ₦6,000.</li>
                  <li>David is rude and will not lend Ade his phone to call Uncle Deji.</li>
                  <li>On a Friday, Ade and Simi go to Mrs Deji's office. In her car boot they find foodstuff and a receipt for ₦46,000. She says she added money to his pay and bought the food for him.</li>
                  <li>Ade is withdrawn from training and told that street hawkers are better off than a big dreamer with small means. He hawks full-time and now pays about 80% of his expenses.</li>
                  <li>Simi brings a medical book from school every Friday, but exhaustion makes him sleep over it.</li>
                </ol>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">The laptop arithmetic</h4>
                <div className="overflow-x-auto mb-4">
                  <table className="w-full border-collapse text-sm">
                    <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Source</th><th className="border border-virtue-orange/30 p-2 text-left">Amount</th></tr></thead>
                    <tbody>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Wages expected from Mrs Deji</td><td className="border border-virtue-orange/30 p-2">₦30,000</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Ade's own profit from drinks</td><td className="border border-virtue-orange/30 p-2">₦9,000</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mr Fredrick</td><td className="border border-virtue-orange/30 p-2">₦5,000</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mr Gideon</td><td className="border border-virtue-orange/30 p-2">₦6,000</td></tr>
                      <tr className="bg-virtue-cream/50"><td className="border border-virtue-orange/30 p-2 font-bold">Total: price of the laptop</td><td className="border border-virtue-orange/30 p-2 font-bold">₦50,000</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> exploitation can hide under guardianship. Simi shows that a kind heart can grow in a hostile home. Proverbs to know: character, like smoke, will spread sooner or later; the child who spreads his arms is the one we carry (help those who show effort).</p>
              </div>

              {/* Chapter 4 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 4: Reasons and Reality</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Explain Mr Fredrick's methods, the hunter story and the eviction.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>Simi delivers a letter of invitation from Mr Fredrick Induibuisi, an Igbo man and her school counsellor.</li>
                  <li>His maid, Margret, lets Ade in and buys all his drinks on Fredrick's behalf.</li>
                  <li>Ade accidentally trips into what looks like a Yoruba prostration. Fredrick praises his respect for culture.</li>
                  <li>Fredrick shows his sticky-note "time management chart". Five minutes of planning saves hours. Start with the simplest task, tick it off and build momentum. Motivation only gets you started.</li>
                  <li>They discuss SMART goals. Ade himself explains the letters: Specific, Measurable, Achievable, Relevant, Time-bound.</li>
                  <li>Fredrick advises him to read a little every day and to prepare for what he hopes and prays for. His own father taught that the worst day is one on which you learn nothing.</li>
                  <li>Fredrick gives Ade a small Nokia phone with a memory card (it has no SIM card).</li>
                  <li>Ade stops blaming Mrs Deji and controls what he can. Fredrick buys from him every three days so that he can rest and read.</li>
                  <li>Uncle Deji returns and Ade stops hawking.</li>
                  <li>One Monday, Mrs Deji's golden necklace goes missing. She searches bags and produces wrapped white powder from Ade's. David calls it cocaine. Uncle Deji moves to call the NDLEA; Mrs Deji persuades him to send Ade away instead.</li>
                </ol>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">The fearless hunter</h4>
                <p className="mb-3 text-virtue-brown/90">A wolf frightens farmers from their land and hunger follows. Hunters return wounded and are pitied. The worst hit has six lacerations, so one hunter sets himself a target of seven, thinking the wolf would then be tired. It is not, and after more pain he withdraws. After healing, he returns with a different focus: feeding the young and giving the old peace. Because his reasons are bigger than the painful reality, he kills the wolf.</p>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> a strong purpose outlasts pain. A limit fixed in the mind becomes a limit in action.</p>
                <p className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400 mt-3"><strong>Exam caution:</strong> the book does not say who put the powder in the bag. Do not choose an option claiming that someone was seen planting it.</p>
              </div>

              {/* Chapter 5 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 5: Through the Milestone</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Account for Ade's choices after the eviction, especially his refusal of crime.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>Ade walks for miles looking for work and is politely turned away.</li>
                  <li>He rests on a bench at The Pathfinder Orphanage. The name recalls Dad's story: he visited an orphanage with a gift and met Ade's mother, who had been raised there and was back on a university break. Ade is not sure this is the same branch.</li>
                  <li>He decides that his suffering should lead to a purpose so that his descendants do not suffer the same way.</li>
                  <li>Jerry pulls up in a tinted Honda with three gang members, takes him home, feeds him spaghetti and gives him a room.</li>
                  <li>Ade calls the missing item a "golden bracelet" here; in Chapter 4 it is a necklace.</li>
                  <li>Jerry reveals that they do "strategic robbery". A briefcase of cash and a pistol are shown. He says Ade's javelin skill would make him a good shot.</li>
                  <li>Ade rejects the offer and urges Jerry to change, quoting Norman Cousins on the tragedy of letting what is inside us die while we live.</li>
                  <li>A gun is pressed to Ade's head. A voice orders that he be freed (the speaker is not named), and he runs.</li>
                  <li>He hides by a pillar at the gate of a three-storey hotel. He switches on the phone recorder to sing, but hears a huge man, Dominic Otche, tell a driver that he has done his part, that others have been paid and that he "killed" for their sake. Ade falls asleep.</li>
                </ol>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> integrity is tested most when one is hungry and homeless. What looks like accident prepares the turning point of the plot.</p>
              </div>

              {/* Chapter 6 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 6: Gratitude</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Describe Mr Nagoma and explain the lessons of gratitude and humility.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>At about 6:30 a.m. a man with a torchlight, who seems to be the gateman, wakes Ade, searches his bag and gives him water.</li>
                  <li>He is Nagoma Maikasua from Katsina State. Nagoma means tenth child; Maikasua (his father's name) refers to a child born on a market day.</li>
                  <li>He listens to Ade and urges him to be grateful: about two weeks earlier someone had died in that hotel, yet Ade slept safely outside.</li>
                  <li>He quotes John Lennon: if things are not yet okay, it is not the end.</li>
                  <li>He buys bread and akara (a "local burger") and offers Ade work at his water factory. He also keeps about 1,500 chickens.</li>
                  <li>Ade prostrates in thanks.</li>
                  <li>Nagoma explains that he is really Mrs Bunmi's driver, covering the gate because the gateman left. Wealth should not change one's humility.</li>
                  <li>His mentor, Mrs Bunmi, once asked whether his children would inherit her cars if he died driving her. This pushed him to build something of his own.</li>
                  <li>Mrs Bunmi, owner of the hotel, is in prison awaiting trial: one business partner died and the other accused her. Ade asks to attend the trial the following week.</li>
                </ol>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> do not judge by appearance. Good mentorship multiplies: Bunmi lifts Nagoma, and Nagoma lifts Ade.</p>
              </div>

              {/* Chapter 7 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 7: The Verdict</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Follow the trial and explain why Ade's testimony matters.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">People in court</h4>
                <div className="overflow-x-auto mb-4">
                  <table className="w-full border-collapse text-sm">
                    <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Person</th><th className="border border-virtue-orange/30 p-2 text-left">Role</th></tr></thead>
                    <tbody>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mrs Bunmi Akintunde</td><td className="border border-virtue-orange/30 p-2">Defendant, accused of poisoning Clara</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Dominic Otche</td><td className="border border-virtue-orange/30 p-2">Complainant and business partner</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Barrister Tony Otche</td><td className="border border-virtue-orange/30 p-2">Prosecution lawyer</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Barrister Jide Bode</td><td className="border border-virtue-orange/30 p-2">Defence lawyer</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Zani</td><td className="border border-virtue-orange/30 p-2">Room-service staff, prosecution witness</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">A female judge</td><td className="border border-virtue-orange/30 p-2">Presides and gives the verdict</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">The bailiff</td><td className="border border-virtue-orange/30 p-2">Calls the court to order and helps with audio equipment</td></tr>
                    </tbody>
                  </table>
                </div>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>Mrs Bunmi is a widow in her mid-40s with children in the United Kingdom and Canada. Nagoma is 36.</li>
                  <li>The prosecution presses close-ended questions: she refused a waiter's help, served the drinks herself, replaced them and did not drink.</li>
                  <li>The defence replies that she does not drink alcohol and replaced the drinks to keep the hotel's sales records accurate, since she was paying for the meeting. The judge overrules both of the defence objections.</li>
                  <li>Ade recognises Dominic as the man at the gate.</li>
                  <li>Nagoma recalls that Zani had volunteered to watch the gate that night, and calls her a betrayer.</li>
                  <li>They find the recording on the Nokia. It is muffled and Nagoma fears a suit for calumny (false accusation).</li>
                  <li>When the judge asks whether any relative or friend has something to say, Ade stands up. With the bailiff's help the audio becomes clear.</li>
                  <li>The verdict goes in Mrs Bunmi's favour.</li>
                </ol>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> courage and conscience serve justice. Ade, who was condemned without proof, saves another person who was wrongly accused. The text does not report a later trial or sentence for Dominic.</p>
              </div>

              {/* Chapter 8 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 8: The Written Words</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Explain the background of the case, Jide's message and the adoption.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>A few days later Mrs Bunmi hosts Ade, Nagoma, Barrister Jide and about five loyal staff.</li>
                  <li>She says detention taught her to value liberty and to tell genuine love from conditional love.</li>
                  <li>Background: Bunmi, Clara and Dominic were members of De-Classic Group, a conglomerate. Bunmi, the largest shareholder, was chairperson. They met to celebrate a private contract worth millions of dollars. She borrowed chilled wine from the hotel, to be replaced with her own, and served it. Dominic later reported that Clara had died after he took her to hospital, and alleged that Bunmi poisoned her to gain more shares and more of the contract.</li>
                  <li>The first trial was adjourned. Interviews and security footage had not proved her innocence.</li>
                  <li>Barrister Jide says that silence towards corruption permits it, and that one lost soul may mean many lost dreams. We should correct wrong out of love, not merely pity those who fall.</li>
                  <li>Ade says silence would have wounded his conscience.</li>
                  <li>Mrs Bunmi offers to adopt him. The legal process begins with signatures.</li>
                  <li>Ade takes preparatory classes, gains admission to study Medicine and Surgery, specialises in ophthalmology and founds a private hospital, later a subsidiary of a large healthcare group in which he holds significant shares.</li>
                </ol>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> one act of courage can restore two lives: Bunmi's freedom and Ade's future.</p>
              </div>

              {/* Chapter 9 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 9: The Four Letters of 'Love'</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Explain the chapter's ideas on giving, marriage, peer influence and reunion.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>On a Saturday morning Ade, Mrs Bunmi and Mr Nagoma (now 50) set out to visit a prison after the completion of the new hospital.</li>
                  <li>Mrs Bunmi teaches that one need not have excess to give; the heart behind a gift matters most.</li>
                  <li>She asks when Ade will marry. Singlehood should be used to prepare, not merely to wait. Each person should practise the qualities he or she wants in a spouse.</li>
                  <li>Analogy: a man who loves oranges but plants an apple seed gets apples however much he waters it. Water stands for love; the fruit stands for other essential qualities.</li>
                  <li>At a supermarket they buy gifts and drinks. A hanging sign advises people to eat food as medicine so as not to eat medicine as food.</li>
                  <li>Ade confesses a brief SS3 relationship, started after friends taunted him. A mentor advised him to end it. Mrs Bunmi warns about environmental influence in the "formative phase".</li>
                  <li>In traffic, Ade buys oranges from a boy and then recognises a drinks hawker: Simi. She joins the trip.</li>
                </ol>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> love matters but is not enough for marriage; character matters too. Kindness returns: the cousin who brought books is found again.</p>
              </div>

              {/* Chapter 10 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 10: The Cost of Freedom</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Explain Ade's advice on habits and the significance of meeting Jerry.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>Officer Otche checks identification; Officer Duke guides the tour. No photographs or videos are allowed, and tins and cans are removed from gifts because they can become weapons.</li>
                  <li>In one cell are Tope (fashion design), Jimmy (art), Emeka and Bayo (business plans).</li>
                  <li>Jimmy's drawing reads "Home Away from Home", with a padlock and inserted key. He made it when reminded he would soon be leaving.</li>
                  <li>Jimmy is serving 15 years for cocaine trafficking (possession with intent to distribute). He admits that small amounts are still smuggled to him.</li>
                </ol>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">Ade's method for breaking addiction</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>Believe that you can change.</li>
                  <li>Do not fight a habit; replace it.</li>
                  <li>Stop repeating the negative word. Say what you want: more exercise, not "no more cocaine".</li>
                  <li>Write the negative thoughts, then destroy the paper (for example, burn it). Keep and read aloud the positive statements.</li>
                  <li>Exercise at the time you would have used the drug. Stay with people pursuing the same goal.</li>
                </ol>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">Jerry</h4>
                <p className="mb-3 text-virtue-brown/90">In a high-risk wing, Ade finds Jerry, injured in the left leg by bullets and awaiting trial the next Monday; his gang members are dead. Jerry says he has failed his generation and wasted his potential through greed, and wishes he had listened. He falls, and Ade reaches through the bars but cannot help. The gifts are passed in as they leave.</p>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> freedom is precious. Prison locks up not only people but books, songs, films and voices that might have been.</p>
              </div>

              {/* Chapter 11 */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-virtue-brown mb-3">Chapter 11: Collision</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-3">Lesson objectives: Narrate the surgery and explain the meaning of the title.</p>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">What happens</h4>
                <ol className="list-decimal list-inside space-y-2 mb-4 text-virtue-brown/90">
                  <li>Simi reveals that Mrs Deji (62) is blind. Surgery for endophthalmitis (an eye infection) was carelessly done and detached both retinas. Delay made matters worse.</li>
                  <li>The family is in ruins: her law firm runs on loans, her drinks business is bankrupt after she was duped, Uncle Deji struggles with addiction and David, abroad on scholarship, does not call.</li>
                  <li>The first surgery had carried a 60% chance of full vision and a 40% chance of failure.</li>
                  <li>Ade's B-scan shows complete retinal detachment in both eyes. He estimates a 30% chance of restoring sight and asks Simi to keep his identity secret.</li>
                  <li>The plan was four hours; the operation takes an extra hour (five hours in all).</li>
                  <li>At first there is no light perception. She speaks, later sees blurrily, and improves over the following month.</li>
                  <li>Uncle Deji recognises Ade and weeps in his arms. Mrs Deji learns from Simi that Ade was her surgeon and apologises.</li>
                  <li>Ade forgives her, saying the pain contributed to his growth, and urges her to treat people kindly because one never knows their future.</li>
                  <li>Uncle Deji regrets that he did not help. Jimmy sends a message that he has kept his new habits.</li>
                </ol>
                <h4 className="font-semibold text-virtue-brown mt-4 mb-2">The surgical team</h4>
                <div className="overflow-x-auto mb-4">
                  <table className="w-full border-collapse text-sm">
                    <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Member</th><th className="border border-virtue-orange/30 p-2 text-left">Role</th></tr></thead>
                    <tbody>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Dr Ade</td><td className="border border-virtue-orange/30 p-2">Leader of the surgical team</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Dr Eze</td><td className="border border-virtue-orange/30 p-2">Ophthalmologist; educates the patient and obtains consent</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Dr Ahmad</td><td className="border border-virtue-orange/30 p-2">Anaesthetist</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Dr Amaka</td><td className="border border-virtue-orange/30 p-2">Retina specialist</td></tr>
                      <tr><td className="border border-virtue-orange/30 p-2 font-bold">Dr John Kayode</td><td className="border border-virtue-orange/30 p-2">Surgical nurse practitioner</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange"><strong>Lesson:</strong> forgiveness completes success. Past and present "collide" when the boy once thrown out restores the sight of the woman who threw him out.</p>
                <p className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400 mt-3"><strong>Exam caution:</strong> the book does not say that Dr Amaka is the Amaka who trained with Ade.</p>
              </div>
            </section>

            {/* ============ PART 3 ============ */}
            <section id="part-3" className="scroll-mt-24 pt-8 border-t-2 border-virtue-orange/20">
              <h2 className="text-2xl font-bold text-virtue-brown border-b-2 border-virtue-orange pb-2 mb-6">Part 3: Characters</h2>

              <h3 className="text-xl font-semibold text-virtue-brown mt-6 mb-3">Major characters</h3>

              <div className="space-y-4">
                <div className="bg-virtue-cream/50 p-4 rounded-lg">
                  <h4 className="font-bold text-virtue-brown">Ade Deji</h4>
                  <p className="text-virtue-brown/90 text-sm mt-1">The narrator and protagonist. Brilliant, observant, disciplined, respectful and morally firm. He moves from a grieving boy to a hawker, a witness, an adopted son, an ophthalmologist and a man who forgives. He is not perfect: he admits to a secondary-school relationship formed to impress friends, and to being too tired and discouraged to read before Fredrick's help.</p>
                </div>
                <div className="bg-virtue-cream/50 p-4 rounded-lg">
                  <h4 className="font-bold text-virtue-brown">Mr Mike (Ade's father)</h4>
                  <p className="text-virtue-brown/90 text-sm mt-1">A secretary, a widower in his early 50s and a devoted, wise parent. He calls Ade "Doctor", teaches through quotations and stories and promises to sacrifice his car for Ade's education. His values guide Ade after his death.</p>
                </div>
                <div className="bg-virtue-cream/50 p-4 rounded-lg">
                  <h4 className="font-bold text-virtue-brown">Uncle Deji</h4>
                  <p className="text-virtue-brown/90 text-sm mt-1">Mike's only sibling; a small-scale businessman who travels often. He means well at first but is weak before his wife and quick-tempered. He believes the cocaine allegation. Later he struggles with addiction and regrets not helping.</p>
                </div>
                <div className="bg-virtue-cream/50 p-4 rounded-lg">
                  <h4 className="font-bold text-virtue-brown">Mrs Deji (Molara)</h4>
                  <p className="text-virtue-brown/90 text-sm mt-1">A lawyer and drinks wholesaler. Outwardly warm at first, later domineering and harsh. She takes Ade's wages, sends him to hawk and drives him out. Blindness and recovery bring her to apologise.</p>
                </div>
                <div className="bg-virtue-cream/50 p-4 rounded-lg">
                  <h4 className="font-bold text-virtue-brown">Simi (Similoluwa)</h4>
                  <p className="text-virtue-brown/90 text-sm mt-1">Ade's young cousin: kind, intelligent and loyal. She brings books, links him with Fredrick, speaks up over the receipt, reappears as a hawker and seeks help for her mother.</p>
                </div>
                <div className="bg-virtue-cream/50 p-4 rounded-lg">
                  <h4 className="font-bold text-virtue-brown">Mr Fredrick Induibuisi</h4>
                  <p className="text-virtue-brown/90 text-sm mt-1">An Igbo school counsellor; a mentor who is organised, generous and practical. He teaches time management and purpose and gives Ade the phone.</p>
                </div>
                <div className="bg-virtue-cream/50 p-4 rounded-lg">
                  <h4 className="font-bold text-virtue-brown">Mr Nagoma Maikasua</h4>
                  <p className="text-virtue-brown/90 text-sm mt-1">A Hausa driver from Katsina and business owner; humble, humorous, hospitable and loyal. He shelters Ade and stands by Mrs Bunmi.</p>
                </div>
                <div className="bg-virtue-cream/50 p-4 rounded-lg">
                  <h4 className="font-bold text-virtue-brown">Mrs Bunmi Akintunde</h4>
                  <p className="text-virtue-brown/90 text-sm mt-1">A widow, hotel owner and chairperson of De-Classic Group; a generous leader and mentor. Wrongly accused, she is freed by Ade's evidence and becomes his adoptive mother.</p>
                </div>
                <div className="bg-virtue-cream/50 p-4 rounded-lg">
                  <h4 className="font-bold text-virtue-brown">Jerry</h4>
                  <p className="text-virtue-brown/90 text-sm mt-1">Ade's gifted school friend who fears failure and admires quick money. He becomes an armed robber, ends injured in prison and regrets it. He is Ade's foil.</p>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">Minor characters</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Character</th><th className="border border-virtue-orange/30 p-2 text-left">Who they are</th></tr></thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">David</td><td className="border border-virtue-orange/30 p-2">Ade's rude cousin, who calls the powder cocaine; later abroad on scholarship</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mr Gideon</td><td className="border border-virtue-orange/30 p-2">Graphic design boss; pledges ₦6,000</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Amaka</td><td className="border border-virtue-orange/30 p-2">Fellow trainee who hopes to study Nursing</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mr Moses</td><td className="border border-virtue-orange/30 p-2">Mrs Deji's shop manager</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Margret</td><td className="border border-virtue-orange/30 p-2">Mr Fredrick's maid</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Dominic Otche</td><td className="border border-virtue-orange/30 p-2">Bunmi's business partner and accuser; recorded saying he "killed"</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Clara</td><td className="border border-virtue-orange/30 p-2">Business partner who died of poisoning</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Barrister Tony Otche</td><td className="border border-virtue-orange/30 p-2">Prosecutor</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Barrister Jide Bode</td><td className="border border-virtue-orange/30 p-2">Defence lawyer</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Zani</td><td className="border border-virtue-orange/30 p-2">Hotel room-service worker; prosecution witness</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Officer Otche</td><td className="border border-virtue-orange/30 p-2">Prison officer who checks IDs</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Officer Duke</td><td className="border border-virtue-orange/30 p-2">Prison officer who leads the tour</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Tope, Emeka, Bayo</td><td className="border border-virtue-orange/30 p-2">Inmates with plans for new lives</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Jimmy</td><td className="border border-virtue-orange/30 p-2">Inmate artist and addict who reforms</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Dr Eze, Dr Ahmad, Dr Amaka, Dr John Kayode</td><td className="border border-virtue-orange/30 p-2">Surgical team</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">Contrasting pairs</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Pair</th><th className="border border-virtue-orange/30 p-2 text-left">Contrast</th></tr></thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Ade and Jerry</td><td className="border border-virtue-orange/30 p-2">Patience and integrity against the shortcut of crime</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mrs Deji and Mrs Bunmi</td><td className="border border-virtue-orange/30 p-2">Selfish guardianship against generous adoption</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Ara and Agbara</td><td className="border border-virtue-orange/30 p-2">Steady discipline against last-minute strength</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Simi and David</td><td className="border border-virtue-orange/30 p-2">Kindness against pride</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Zani and Nagoma</td><td className="border border-virtue-orange/30 p-2">Betrayal against loyalty</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400 mt-4"><strong>Do not confuse:</strong> Tony Otche (prosecutor), Dominic Otche (complainant) and Officer Otche (prison officer). Do not confuse Officer Duke with Officer Otche.</p>
            </section>

            {/* ============ PART 4 ============ */}
            <section id="part-4" className="scroll-mt-24 pt-8 border-t-2 border-virtue-orange/20">
              <h2 className="text-2xl font-bold text-virtue-brown border-b-2 border-virtue-orange pb-2 mb-6">Part 4: Themes and Lessons</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Theme</th><th className="border border-virtue-orange/30 p-2 text-left">Evidence from the novel</th><th className="border border-virtue-orange/30 p-2 text-left">Lesson</th></tr></thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Resilience and perseverance</td><td className="border border-virtue-orange/30 p-2">Ade survives loss, hawking, eviction and a gun threat</td><td className="border border-virtue-orange/30 p-2">Setbacks need not end a dream</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Discipline and time management</td><td className="border border-virtue-orange/30 p-2">Ara's daily block; Fredrick's sticky note; reading a little daily</td><td className="border border-virtue-orange/30 p-2">Small, steady actions achieve big goals</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Purpose</td><td className="border border-virtue-orange/30 p-2">The hunter; the orphanage; the eye hospital</td><td className="border border-virtue-orange/30 p-2">Reasons must be bigger than reality</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Integrity against get-rich-quick</td><td className="border border-virtue-orange/30 p-2">Ade refuses robbery; Jerry ends in prison</td><td className="border border-virtue-orange/30 p-2">Shortcuts carry a heavy price</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Orphanhood and maltreatment</td><td className="border border-virtue-orange/30 p-2">Wages taken, training stopped, eviction</td><td className="border border-virtue-orange/30 p-2">Dependants need fair care</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mentorship and support</td><td className="border border-virtue-orange/30 p-2">Dad, Fredrick, Gideon, Nagoma, Bunmi</td><td className="border border-virtue-orange/30 p-2">Nobody rises entirely alone</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Justice and civic courage</td><td className="border border-virtue-orange/30 p-2">The trial; Jide's speech</td><td className="border border-virtue-orange/30 p-2">Silence can help wrong to continue</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Kindness and gratitude</td><td className="border border-virtue-orange/30 p-2">Strangers at the hospital; Nagoma's food; Bunmi's thanks</td><td className="border border-virtue-orange/30 p-2">Kindness returns and multiplies</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Forgiveness and reconciliation</td><td className="border border-virtue-orange/30 p-2">Ade treats and forgives Mrs Deji</td><td className="border border-virtue-orange/30 p-2">Mercy completes healing</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Addiction and change</td><td className="border border-virtue-orange/30 p-2">Jimmy's new habits; Uncle Deji's struggle</td><td className="border border-virtue-orange/30 p-2">Replace bad habits with good ones</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Culture and unity</td><td className="border border-virtue-orange/30 p-2">Prostration, proverbs; Yoruba, Igbo and Hausa characters</td><td className="border border-virtue-orange/30 p-2">Respect and goodwill cross ethnic lines</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Friendship and influence</td><td className="border border-virtue-orange/30 p-2">Jerry; the SS3 relationship</td><td className="border border-virtue-orange/30 p-2">Company and environment shape choices</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Freedom</td><td className="border border-virtue-orange/30 p-2">Bunmi's detention; prison visit</td><td className="border border-virtue-orange/30 p-2">Liberty is a gift for using one's potential</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="bg-virtue-cream p-4 rounded-lg border-l-4 border-virtue-orange mt-4"><strong>Answering tip:</strong> a theme is the big idea; a moral is the advice drawn from it. Always link a theme to a specific event.</p>
            </section>

            {/* ============ PART 5 ============ */}
            <section id="part-5" className="scroll-mt-24 pt-8 border-t-2 border-virtue-orange/20">
              <h2 className="text-2xl font-bold text-virtue-brown border-b-2 border-virtue-orange pb-2 mb-6">Part 5: Style, Language and Vocabulary</h2>

              <h3 className="text-xl font-semibold text-virtue-brown mt-6 mb-3">Narrative technique</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Device</th><th className="border border-virtue-orange/30 p-2 text-left">Example</th><th className="border border-virtue-orange/30 p-2 text-left">Effect</th></tr></thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">First-person narration</td><td className="border border-virtue-orange/30 p-2">Ade tells his own story using "I"</td><td className="border border-virtue-orange/30 p-2">Closeness and sympathy</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Retrospection</td><td className="border border-virtue-orange/30 p-2">An older Ade recalls past events</td><td className="border border-virtue-orange/30 p-2">Mature comments on experience</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Flashback</td><td className="border border-virtue-orange/30 p-2">Jerry talk, the drummer, "Doctor" memory</td><td className="border border-virtue-orange/30 p-2">Supplies background</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Foreshadowing</td><td className="border border-virtue-orange/30 p-2">Narrator says the phone later helped him greatly</td><td className="border border-virtue-orange/30 p-2">Creates expectation</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Story within a story</td><td className="border border-virtue-orange/30 p-2">Ara and Agbara; the fearless hunter</td><td className="border border-virtue-orange/30 p-2">Teaches lessons vividly</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Suspense</td><td className="border border-virtue-orange/30 p-2">Recording heard before the case is known</td><td className="border border-virtue-orange/30 p-2">Keeps the reader curious</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Irony</td><td className="border border-virtue-orange/30 p-2">A boy called a drug dealer counsels a drug convict</td><td className="border border-virtue-orange/30 p-2">Exposes false judgement</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Irony</td><td className="border border-virtue-orange/30 p-2">Mrs Deji's sight is restored by the boy she threw out</td><td className="border border-virtue-orange/30 p-2">Drives home forgiveness</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Foil</td><td className="border border-virtue-orange/30 p-2">Jerry against Ade</td><td className="border border-virtue-orange/30 p-2">Sharpens Ade's qualities</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Symbol</td><td className="border border-virtue-orange/30 p-2">Scars stand for healing; sight for understanding; the padlock and key for release</td><td className="border border-virtue-orange/30 p-2">Deepens meaning</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">Figures of speech and expression</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Device</th><th className="border border-virtue-orange/30 p-2 text-left">Example (paraphrased or brief)</th></tr></thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Simile</td><td className="border border-virtue-orange/30 p-2">Ade feels like a lost soul in the city; his life seems like a play with a faulty script</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Personification</td><td className="border border-virtue-orange/30 p-2">Tyres "screeching in protest"</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Analogy</td><td className="border border-virtue-orange/30 p-2">Orange and apple seed (marriage); a bleeding patient and a headache (the brain's priorities)</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Proverb</td><td className="border border-virtue-orange/30 p-2">Character is like smoke; the child who spreads his arms is carried</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Allusion</td><td className="border border-virtue-orange/30 p-2">Napoleon Hill, Picasso, Buffett, Norman Cousins, Andre Gide, John Lennon, Steve Jobs, Gandhi</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Rhetorical question</td><td className="border border-virtue-orange/30 p-2">Ade asks himself why he cannot share his breath with his dying father</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Code-switching and Pidgin</td><td className="border border-virtue-orange/30 p-2">"Ekabo" (welcome); "Mun gode Allah" (we thank God); "Boss na better cook o"</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">Who said it?</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Speaker</th><th className="border border-virtue-orange/30 p-2 text-left">Idea</th></tr></thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mr Mike</td><td className="border border-virtue-orange/30 p-2">Success is measured by the potential we use</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mr Fredrick</td><td className="border border-virtue-orange/30 p-2">Prepare for what you hope and pray for</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">The hunter (as told by Fredrick)</td><td className="border border-virtue-orange/30 p-2">His reasons were bigger than the reality</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mr Nagoma</td><td className="border border-virtue-orange/30 p-2">People, like books, should not be judged by their covers</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mrs Bunmi (quoted by Nagoma)</td><td className="border border-virtue-orange/30 p-2">Extra struggle does not mean you are on the wrong path</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Barrister Jide</td><td className="border border-virtue-orange/30 p-2">Silence about corruption permits it to continue</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Ade to Jimmy</td><td className="border border-virtue-orange/30 p-2">Change a habit; do not fight it</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mrs Bunmi</td><td className="border border-virtue-orange/30 p-2">The mind behind a gift matters more than the gift</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Jerry</td><td className="border border-virtue-orange/30 p-2">He wishes he had listened</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Uncle Deji</td><td className="border border-virtue-orange/30 p-2">He wishes he had helped</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">Vocabulary for comprehension and lexis</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Word</th><th className="border border-virtue-orange/30 p-2 text-left">Meaning</th><th className="border border-virtue-orange/30 p-2 text-left">Nearest opposite</th></tr></thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">resilience</td><td className="border border-virtue-orange/30 p-2">ability to recover from hardship</td><td className="border border-virtue-orange/30 p-2">fragility</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">asphyxia</td><td className="border border-virtue-orange/30 p-2">lack of oxygen from blocked breathing</td><td className="border border-virtue-orange/30 p-2">respiration</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">laryngospasm</td><td className="border border-virtue-orange/30 p-2">sudden closing of the voice box</td><td className="border border-virtue-orange/30 p-2">—</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">autopsy</td><td className="border border-virtue-orange/30 p-2">examination of a body to find the cause of death</td><td className="border border-virtue-orange/30 p-2">—</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">ophthalmologist</td><td className="border border-virtue-orange/30 p-2">eye specialist doctor</td><td className="border border-virtue-orange/30 p-2">—</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">allegation</td><td className="border border-virtue-orange/30 p-2">unproved claim of wrongdoing</td><td className="border border-virtue-orange/30 p-2">proof</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">eviction</td><td className="border border-virtue-orange/30 p-2">forcing someone out of a home</td><td className="border border-virtue-orange/30 p-2">admission</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">integrity</td><td className="border border-virtue-orange/30 p-2">firm honesty</td><td className="border border-virtue-orange/30 p-2">dishonesty</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">serendipity</td><td className="border border-virtue-orange/30 p-2">fortunate discovery by chance</td><td className="border border-virtue-orange/30 p-2">design</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">calumny</td><td className="border border-virtue-orange/30 p-2">false and damaging accusation</td><td className="border border-virtue-orange/30 p-2">praise</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">complainant</td><td className="border border-virtue-orange/30 p-2">person who brings a charge</td><td className="border border-virtue-orange/30 p-2">defendant</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">acquittal</td><td className="border border-virtue-orange/30 p-2">release from a charge</td><td className="border border-virtue-orange/30 p-2">conviction</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">mentor</td><td className="border border-virtue-orange/30 p-2">experienced guide</td><td className="border border-virtue-orange/30 p-2">protégé</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">composure</td><td className="border border-virtue-orange/30 p-2">calmness</td><td className="border border-virtue-orange/30 p-2">agitation</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">complacency</td><td className="border border-virtue-orange/30 p-2">careless self-satisfaction</td><td className="border border-virtue-orange/30 p-2">vigilance</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">endophthalmitis</td><td className="border border-virtue-orange/30 p-2">serious infection inside the eye</td><td className="border border-virtue-orange/30 p-2">—</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">bilateral</td><td className="border border-virtue-orange/30 p-2">on both sides</td><td className="border border-virtue-orange/30 p-2">unilateral</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">detention</td><td className="border border-virtue-orange/30 p-2">keeping in custody</td><td className="border border-virtue-orange/30 p-2">release</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">rehabilitation</td><td className="border border-virtue-orange/30 p-2">restoring a person to a healthy life</td><td className="border border-virtue-orange/30 p-2">relapse</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">transgenerational</td><td className="border border-virtue-orange/30 p-2">affecting later generations</td><td className="border border-virtue-orange/30 p-2">—</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ============ PART 6 ============ */}
            <section id="part-6" className="scroll-mt-24 pt-8 border-t-2 border-virtue-orange/20">
              <h2 className="text-2xl font-bold text-virtue-brown border-b-2 border-virtue-orange pb-2 mb-6">Part 6: Facts to Memorise</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead><tr className="bg-virtue-cream"><th className="border border-virtue-orange/30 p-2 text-left">Item</th><th className="border border-virtue-orange/30 p-2 text-left">Answer</th></tr></thead>
                  <tbody>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">WAEC result</td><td className="border border-virtue-orange/30 p-2">8 As, 1 B (9 subjects)</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Day of the zoo trip</td><td className="border border-virtue-orange/30 p-2">Monday morning</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Cause of Dad's death</td><td className="border border-virtue-orange/30 p-2">Asphyxia due to laryngospasm</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Ara and Agbara</td><td className="border border-virtue-orange/30 p-2">10 blocks, 10 days</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Ages in Uncle Deji's home</td><td className="border border-virtue-orange/30 p-2">David about 15; Ade two years older; Simi 11</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Wages / laptop</td><td className="border border-virtue-orange/30 p-2">₦30,000 / ₦50,000</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Own profit / Fredrick / Gideon</td><td className="border border-virtue-orange/30 p-2">₦9,000 / ₦5,000 / ₦6,000</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Receipt for foodstuff</td><td className="border border-virtue-orange/30 p-2">₦46,000</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Ade's share of his expenses as hawker</td><td className="border border-virtue-orange/30 p-2">About 80%</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">SMART</td><td className="border border-virtue-orange/30 p-2">Specific, Measurable, Achievable, Relevant, Time-bound</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Phone</td><td className="border border-virtue-orange/30 p-2">Small Nokia with memory card</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Orphanage</td><td className="border border-virtue-orange/30 p-2">The Pathfinder Orphanage</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Nagoma's home state</td><td className="border border-virtue-orange/30 p-2">Katsina</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Meaning of Nagoma / Maikasua</td><td className="border border-virtue-orange/30 p-2">Tenth child / born on a market day</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Chickens</td><td className="border border-virtue-orange/30 p-2">About 1,500</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Bunmi's company</td><td className="border border-virtue-orange/30 p-2">De-Classic Group</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Victim</td><td className="border border-virtue-orange/30 p-2">Miss Clara</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Jimmy's artwork</td><td className="border border-virtue-orange/30 p-2">Home Away from Home</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Jimmy's sentence</td><td className="border border-virtue-orange/30 p-2">15 years</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Mrs Deji's age at surgery</td><td className="border border-virtue-orange/30 p-2">62</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Chances: first surgery / Ade's estimate</td><td className="border border-virtue-orange/30 p-2">60% / 30%</td></tr>
                    <tr><td className="border border-virtue-orange/30 p-2 font-bold">Surgery duration</td><td className="border border-virtue-orange/30 p-2">An hour beyond the 4-hour plan (5 hours)</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-virtue-brown mt-8 mb-3">Points where the text may surprise you</h3>
              <ol className="list-decimal list-inside space-y-2 text-virtue-brown/90">
                <li>The jewellery is a necklace in Chapter 4 and a bracelet when Ade retells the story in Chapter 5.</li>
                <li>Chapter 3 is headed "The Tides" but listed as "Through the Tides".</li>
                <li>Mr Gideon once addresses Ade as "Sam" in Chapter 3.</li>
                <li>David is about 15, yet Uncle Deji says he has just gained admission to university.</li>
              </ol>
            </section>

            {/* ============ PART 7 ============ */}
            <section id="part-7" className="scroll-mt-24 pt-8 border-t-2 border-virtue-orange/20">
              <h2 className="text-2xl font-bold text-virtue-brown border-b-2 border-virtue-orange pb-2 mb-6">Part 7: Practice Questions</h2>
              <p className="mb-6 text-virtue-brown/80">Choose the best option. Answers are in Part 8. Do the quiz for each chapter after studying it.</p>

              {/* Chapter 1 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 1 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> The trip that opens the novel was to<br/>A. a museum &nbsp;&nbsp; B. an orphanage &nbsp;&nbsp; C. a university &nbsp;&nbsp; D. a zoo</p>
                  <p><strong>2.</strong> Ade's WAEC result was<br/>A. nine As &nbsp;&nbsp; B. seven As and two Bs &nbsp;&nbsp; C. eight As and one B &nbsp;&nbsp; D. six As and three Bs</p>
                  <p><strong>3.</strong> Who took over the wheel when Mr Mike had a seizure?<br/>A. Uncle Deji &nbsp;&nbsp; B. Jerry &nbsp;&nbsp; C. Mr Nagoma &nbsp;&nbsp; D. Ade</p>
                  <p><strong>4.</strong> Ade became Jerry's friend after paying for Jerry's<br/>A. transport &nbsp;&nbsp; B. doughnut &nbsp;&nbsp; C. spaghetti &nbsp;&nbsp; D. textbook</p>
                  <p><strong>5.</strong> According to Ade's father, true success is measured by<br/>A. how much of one's potential is used &nbsp;&nbsp; B. the amount of money one has &nbsp;&nbsp; C. the number of people one defeats &nbsp;&nbsp; D. the titles one holds</p>
                  <p><strong>6.</strong> In the parable, who moved one block each day?<br/>A. Jerry &nbsp;&nbsp; B. Ara &nbsp;&nbsp; C. the consultant &nbsp;&nbsp; D. Agbara</p>
                  <p><strong>7.</strong> On which day did Agbara begin moving the blocks?<br/>A. tenth &nbsp;&nbsp; B. fifth &nbsp;&nbsp; C. ninth &nbsp;&nbsp; D. first</p>
                  <p><strong>8.</strong> The blocks in the parable represent<br/>A. school subjects &nbsp;&nbsp; B. stolen wealth &nbsp;&nbsp; C. family burdens &nbsp;&nbsp; D. goals broken into steps</p>
                </div>
              </div>

              {/* Chapter 2 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 2 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> Who told Ade that his father had died?<br/>A. a doctor &nbsp;&nbsp; B. Mrs Deji &nbsp;&nbsp; C. Uncle Deji &nbsp;&nbsp; D. a nurse</p>
                  <p><strong>2.</strong> Ade did not want his uncle to phone his wife because<br/>A. telling someone would make the death real &nbsp;&nbsp; B. Mrs Deji disliked calls &nbsp;&nbsp; C. the phone was faulty &nbsp;&nbsp; D. the doctors forbade it</p>
                  <p><strong>3.</strong> The gifted performer who stirred Ade's ambition played the<br/>A. guitar &nbsp;&nbsp; B. drums &nbsp;&nbsp; C. flute &nbsp;&nbsp; D. piano</p>
                  <p><strong>4.</strong> Why was the performer blind?<br/>A. he was born blind &nbsp;&nbsp; B. he had a car accident &nbsp;&nbsp; C. a surgery went wrong &nbsp;&nbsp; D. an eye illness was not diagnosed early</p>
                  <p><strong>5.</strong> Mr Mike worked as a<br/>A. secretary &nbsp;&nbsp; B. lawyer &nbsp;&nbsp; C. trader &nbsp;&nbsp; D. driver</p>
                  <p><strong>6.</strong> What did Dad say he would sell to pay for Ade's education?<br/>A. his house &nbsp;&nbsp; B. his car &nbsp;&nbsp; C. his land &nbsp;&nbsp; D. his shop</p>
                  <p><strong>7.</strong> Ade's mother was raised in<br/>A. Uncle Deji's home &nbsp;&nbsp; B. a prison compound &nbsp;&nbsp; C. an orphanage &nbsp;&nbsp; D. Katsina</p>
                  <p><strong>8.</strong> Laryngospasm chiefly obstructs the<br/>A. eyes &nbsp;&nbsp; B. ears &nbsp;&nbsp; C. stomach &nbsp;&nbsp; D. airway</p>
                </div>
              </div>

              {/* Chapter 3 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 3 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> Which skill did Ade choose to learn?<br/>A. fashion design &nbsp;&nbsp; B. nursing &nbsp;&nbsp; C. photography &nbsp;&nbsp; D. graphic design</p>
                  <p><strong>2.</strong> Ade's training boss was<br/>A. Mr Moses &nbsp;&nbsp; B. Mr Fredrick &nbsp;&nbsp; C. Mr Gideon &nbsp;&nbsp; D. Mr Dominic</p>
                  <p><strong>3.</strong> Amaka hoped to study<br/>A. Accounting &nbsp;&nbsp; B. Nursing &nbsp;&nbsp; C. Medicine &nbsp;&nbsp; D. Law</p>
                  <p><strong>4.</strong> How much did Mrs Deji agree to pay Ade for two months?<br/>A. ₦30,000 &nbsp;&nbsp; B. ₦35,000 &nbsp;&nbsp; C. ₦50,000 &nbsp;&nbsp; D. ₦46,000</p>
                  <p><strong>5.</strong> Mr Gideon promised to contribute<br/>A. ₦9,000 &nbsp;&nbsp; B. ₦5,000 &nbsp;&nbsp; C. ₦6,000 &nbsp;&nbsp; D. ₦20,000</p>
                  <p><strong>6.</strong> Where did Ade and Simi find the receipt?<br/>A. on the bookshelf &nbsp;&nbsp; B. in Ade's bag &nbsp;&nbsp; C. on the office desk &nbsp;&nbsp; D. in the car boot</p>
                  <p><strong>7.</strong> Who allowed Ade to sell drinks after the shop closed?<br/>A. Margret &nbsp;&nbsp; B. Mr Moses &nbsp;&nbsp; C. Uncle Deji &nbsp;&nbsp; D. David</p>
                  <p><strong>8.</strong> On which day did Simi bring Ade a medical book?<br/>A. Friday &nbsp;&nbsp; B. Saturday &nbsp;&nbsp; C. Sunday &nbsp;&nbsp; D. Monday</p>
                </div>
              </div>

              {/* Chapter 4 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 4 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> Mr Fredrick worked at Simi's school as a<br/>A. librarian &nbsp;&nbsp; B. principal &nbsp;&nbsp; C. counsellor &nbsp;&nbsp; D. nurse</p>
                  <p><strong>2.</strong> Ade's unplanned greeting at the library door looked like<br/>A. a curtsy &nbsp;&nbsp; B. a prostration &nbsp;&nbsp; C. a handshake &nbsp;&nbsp; D. a salute</p>
                  <p><strong>3.</strong> Fredrick called his written daily plan a<br/>A. study register &nbsp;&nbsp; B. survival map &nbsp;&nbsp; C. success diary &nbsp;&nbsp; D. time management chart</p>
                  <p><strong>4.</strong> The M in SMART stands for<br/>A. Measurable &nbsp;&nbsp; B. Motivated &nbsp;&nbsp; C. Meaningful &nbsp;&nbsp; D. Manageable</p>
                  <p><strong>5.</strong> What threatened the farmers in the hunter story?<br/>A. a flood &nbsp;&nbsp; B. a lion &nbsp;&nbsp; C. a band of robbers &nbsp;&nbsp; D. a wolf</p>
                  <p><strong>6.</strong> What target did the hunter set on his first attempt?<br/>A. to endure seven lacerations &nbsp;&nbsp; B. to hunt for seven days &nbsp;&nbsp; C. to take six men &nbsp;&nbsp; D. to fire seven shots</p>
                  <p><strong>7.</strong> Which gift from Fredrick later became very important?<br/>A. a camera &nbsp;&nbsp; B. a phone &nbsp;&nbsp; C. a laptop &nbsp;&nbsp; D. a jotter</p>
                  <p><strong>8.</strong> Who first called the white powder cocaine?<br/>A. Uncle Deji &nbsp;&nbsp; B. Simi &nbsp;&nbsp; C. David &nbsp;&nbsp; D. Mrs Deji</p>
                </div>
              </div>

              {/* Chapter 5 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 5 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> The orphanage where Ade rested was called<br/>A. De-Classic Orphanage &nbsp;&nbsp; B. Home Away from Home &nbsp;&nbsp; C. The Milestone Home &nbsp;&nbsp; D. The Pathfinder Orphanage</p>
                  <p><strong>2.</strong> Who drove up as Ade left the orphanage?<br/>A. Jerry &nbsp;&nbsp; B. David &nbsp;&nbsp; C. Dominic &nbsp;&nbsp; D. Nagoma</p>
                  <p><strong>3.</strong> Jerry described his work as<br/>A. private business &nbsp;&nbsp; B. strategic robbery &nbsp;&nbsp; C. security work &nbsp;&nbsp; D. drug trading</p>
                  <p><strong>4.</strong> Jerry said Ade's skill at which sport would help him shoot?<br/>A. table tennis &nbsp;&nbsp; B. athletics relay &nbsp;&nbsp; C. javelin &nbsp;&nbsp; D. football</p>
                  <p><strong>5.</strong> Ade's response to Jerry's offer was<br/>A. outright rejection &nbsp;&nbsp; B. delayed acceptance &nbsp;&nbsp; C. a request for money &nbsp;&nbsp; D. silent agreement</p>
                  <p><strong>6.</strong> Why did Ade switch on his phone recorder?<br/>A. Nagoma asked him to &nbsp;&nbsp; B. he wanted to sing &nbsp;&nbsp; C. he suspected a murder &nbsp;&nbsp; D. he wanted to record Jerry</p>
                  <p><strong>7.</strong> The man Ade heard outside the hotel identified himself as<br/>A. Officer Duke &nbsp;&nbsp; B. Jide Bode &nbsp;&nbsp; C. Dominic Otche &nbsp;&nbsp; D. Tony Otche</p>
                  <p><strong>8.</strong> Before rejecting Jerry, Ade had hoped Jerry's job might be one he could<br/>A. report &nbsp;&nbsp; B. teach &nbsp;&nbsp; C. finance &nbsp;&nbsp; D. join</p>
                </div>
              </div>

              {/* Chapter 6 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 6 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> Ade first took Nagoma to be the<br/>A. manager &nbsp;&nbsp; B. owner &nbsp;&nbsp; C. driver &nbsp;&nbsp; D. gateman</p>
                  <p><strong>2.</strong> Nagoma comes from<br/>A. Kano State &nbsp;&nbsp; B. Ogun State &nbsp;&nbsp; C. Katsina State &nbsp;&nbsp; D. Kaduna State</p>
                  <p><strong>3.</strong> The name Nagoma means<br/>A. tenth child &nbsp;&nbsp; B. kind stranger &nbsp;&nbsp; C. market-day child &nbsp;&nbsp; D. first son</p>
                  <p><strong>4.</strong> The food Nagoma called a local burger was bread with<br/>A. egg &nbsp;&nbsp; B. akara &nbsp;&nbsp; C. suya &nbsp;&nbsp; D. moi-moi</p>
                  <p><strong>5.</strong> Nagoma offered Ade work at his<br/>A. poultry farm &nbsp;&nbsp; B. hotel kitchen &nbsp;&nbsp; C. water factory &nbsp;&nbsp; D. bakery</p>
                  <p><strong>6.</strong> Nagoma's actual job for Mrs Bunmi was<br/>A. accountant &nbsp;&nbsp; B. driver &nbsp;&nbsp; C. manager &nbsp;&nbsp; D. cook</p>
                  <p><strong>7.</strong> Whom did Nagoma quote about things being okay in the end?<br/>A. Picasso &nbsp;&nbsp; B. Gandhi &nbsp;&nbsp; C. Napoleon Hill &nbsp;&nbsp; D. John Lennon</p>
                  <p><strong>8.</strong> Mrs Bunmi was absent from the hotel because she was<br/>A. in prison awaiting trial &nbsp;&nbsp; B. abroad with her children &nbsp;&nbsp; C. ill in hospital &nbsp;&nbsp; D. attending a conference</p>
                </div>
              </div>

              {/* Chapter 7 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 7 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> The prosecution lawyer was<br/>A. Barrister Jide Bode &nbsp;&nbsp; B. Barrister Tony Otche &nbsp;&nbsp; C. Dominic Otche &nbsp;&nbsp; D. Officer Otche</p>
                  <p><strong>2.</strong> Zani worked at the hotel as<br/>A. a receptionist &nbsp;&nbsp; B. the manager &nbsp;&nbsp; C. room-service staff &nbsp;&nbsp; D. a security guard</p>
                  <p><strong>3.</strong> Why did Mrs Bunmi not drink the wine?<br/>A. she knew it was poisoned &nbsp;&nbsp; B. she was ill &nbsp;&nbsp; C. there was not enough &nbsp;&nbsp; D. she does not drink alcohol</p>
                  <p><strong>4.</strong> She replaced the drinks in order to<br/>A. keep the hotel's records accurate &nbsp;&nbsp; B. impress the judge &nbsp;&nbsp; C. reward Zani &nbsp;&nbsp; D. hide the poison</p>
                  <p><strong>5.</strong> Who had volunteered to watch the gate for Nagoma?<br/>A. Margret &nbsp;&nbsp; B. Clara &nbsp;&nbsp; C. Zani &nbsp;&nbsp; D. the akara seller</p>
                  <p><strong>6.</strong> Nagoma first refused to use the recording because it was<br/>A. in another language &nbsp;&nbsp; B. unclear &nbsp;&nbsp; C. too short &nbsp;&nbsp; D. deleted</p>
                  <p><strong>7.</strong> Who helped to make the recording audible in court?<br/>A. the judge &nbsp;&nbsp; B. the prosecutor &nbsp;&nbsp; C. Zani &nbsp;&nbsp; D. the bailiff</p>
                  <p><strong>8.</strong> Ade testified although he was uncertain because<br/>A. silence would trouble his conscience &nbsp;&nbsp; B. he wanted a job &nbsp;&nbsp; C. Jide forced him &nbsp;&nbsp; D. he had been paid</p>
                </div>
              </div>

              {/* Chapter 8 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 8 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> Mrs Bunmi said detention taught her most to value her<br/>A. liberty &nbsp;&nbsp; B. title &nbsp;&nbsp; C. hotel &nbsp;&nbsp; D. wealth</p>
                  <p><strong>2.</strong> The three partners belonged to<br/>A. Molara and Company &nbsp;&nbsp; B. De-Classic Group &nbsp;&nbsp; C. Centurion Group &nbsp;&nbsp; D. Pathfinder Group</p>
                  <p><strong>3.</strong> What were the partners celebrating?<br/>A. a birthday &nbsp;&nbsp; B. a hotel opening &nbsp;&nbsp; C. a new private contract &nbsp;&nbsp; D. a court victory</p>
                  <p><strong>4.</strong> Who took Miss Clara to hospital?<br/>A. Nagoma &nbsp;&nbsp; B. Zani &nbsp;&nbsp; C. Bunmi &nbsp;&nbsp; D. Dominic</p>
                  <p><strong>5.</strong> The motive alleged against Bunmi was to<br/>A. gain more shares and profit &nbsp;&nbsp; B. take over Clara's home &nbsp;&nbsp; C. protect her children &nbsp;&nbsp; D. settle an old quarrel</p>
                  <p><strong>6.</strong> Who said that silence towards corruption permits it?<br/>A. Ade &nbsp;&nbsp; B. Mr Fredrick &nbsp;&nbsp; C. Barrister Jide &nbsp;&nbsp; D. Mr Nagoma</p>
                  <p><strong>7.</strong> Ade gained admission to study<br/>A. Nursing &nbsp;&nbsp; B. Medicine and Surgery &nbsp;&nbsp; C. Optometry only &nbsp;&nbsp; D. Law</p>
                  <p><strong>8.</strong> Ade's specialism became<br/>A. paediatrics &nbsp;&nbsp; B. cardiology &nbsp;&nbsp; C. neurosurgery &nbsp;&nbsp; D. ophthalmology</p>
                </div>
              </div>

              {/* Chapter 9 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 9 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> Who suggested the prison visit?<br/>A. Mrs Bunmi &nbsp;&nbsp; B. Mr Nagoma &nbsp;&nbsp; C. Simi &nbsp;&nbsp; D. Jimmy</p>
                  <p><strong>2.</strong> The visit took place on a<br/>A. Monday &nbsp;&nbsp; B. Saturday &nbsp;&nbsp; C. Friday &nbsp;&nbsp; D. Sunday</p>
                  <p><strong>3.</strong> In the seed analogy, water represents<br/>A. money &nbsp;&nbsp; B. beauty &nbsp;&nbsp; C. love &nbsp;&nbsp; D. education</p>
                  <p><strong>4.</strong> According to the chapter, singlehood should be used to<br/>A. test many partners &nbsp;&nbsp; B. gather wealth &nbsp;&nbsp; C. wait idly &nbsp;&nbsp; D. prepare</p>
                  <p><strong>5.</strong> Ade's brief school relationship began because of<br/>A. friends' taunts &nbsp;&nbsp; B. his father's advice &nbsp;&nbsp; C. a school project &nbsp;&nbsp; D. Simi's request</p>
                  <p><strong>6.</strong> Who advised Ade to end that relationship?<br/>A. the girl's parents &nbsp;&nbsp; B. Mr Nagoma &nbsp;&nbsp; C. his mentor &nbsp;&nbsp; D. his classmate Jerry</p>
                  <p><strong>7.</strong> What did Ade buy from a young boy in traffic?<br/>A. cold drinks &nbsp;&nbsp; B. bread &nbsp;&nbsp; C. a newspaper &nbsp;&nbsp; D. oranges</p>
                  <p><strong>8.</strong> Where did Ade see Simi again?<br/>A. at the prison gate &nbsp;&nbsp; B. in traffic &nbsp;&nbsp; C. in the supermarket &nbsp;&nbsp; D. at the hospital</p>
                </div>
              </div>

              {/* Chapter 10 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 10 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> Who guided the visitors through the prison?<br/>A. Officer Duke &nbsp;&nbsp; B. Officer Otche &nbsp;&nbsp; C. Barrister Jide &nbsp;&nbsp; D. Jimmy</p>
                  <p><strong>2.</strong> Why were tins and cans removed from the gifts?<br/>A. they were too heavy &nbsp;&nbsp; B. inmates could use them as weapons &nbsp;&nbsp; C. they were expired &nbsp;&nbsp; D. officers wanted them</p>
                  <p><strong>3.</strong> Jimmy's art showed a<br/>A. bird and cage &nbsp;&nbsp; B. broken chain &nbsp;&nbsp; C. gate and ladder &nbsp;&nbsp; D. padlock and key</p>
                  <p><strong>4.</strong> Jimmy was jailed for a crime involving<br/>A. murder &nbsp;&nbsp; B. fraud &nbsp;&nbsp; C. cocaine &nbsp;&nbsp; D. armed robbery</p>
                  <p><strong>5.</strong> Ade's key advice on habit was to<br/>A. replace it &nbsp;&nbsp; B. fight it harder &nbsp;&nbsp; C. ignore it &nbsp;&nbsp; D. hide it</p>
                  <p><strong>6.</strong> Which positive practice did Ade use as an example?<br/>A. sewing &nbsp;&nbsp; B. drawing &nbsp;&nbsp; C. exercise &nbsp;&nbsp; D. sleeping</p>
                  <p><strong>7.</strong> Which part of Jerry had been damaged?<br/>A. right leg &nbsp;&nbsp; B. left leg &nbsp;&nbsp; C. right arm &nbsp;&nbsp; D. left eye</p>
                  <p><strong>8.</strong> Jerry attributed the waste of his potential to<br/>A. illness &nbsp;&nbsp; B. his parents &nbsp;&nbsp; C. poverty alone &nbsp;&nbsp; D. greed</p>
                </div>
              </div>

              {/* Chapter 11 Quiz */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Chapter 11 Quiz</h3>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> Mrs Deji's first surgery was to treat<br/>A. short sight &nbsp;&nbsp; B. glaucoma &nbsp;&nbsp; C. cataract &nbsp;&nbsp; D. endophthalmitis</p>
                  <p><strong>2.</strong> The test Ade used to confirm the detachment was<br/>A. blood test &nbsp;&nbsp; B. X-ray &nbsp;&nbsp; C. B-scan ultrasound &nbsp;&nbsp; D. autopsy</p>
                  <p><strong>3.</strong> Ade put the chance of restoring her sight at<br/>A. 40% &nbsp;&nbsp; B. 30% &nbsp;&nbsp; C. 60% &nbsp;&nbsp; D. 80%</p>
                  <p><strong>4.</strong> Who obtained Mrs Deji's consent?<br/>A. Dr Eze &nbsp;&nbsp; B. Dr Ahmad &nbsp;&nbsp; C. Dr Ade &nbsp;&nbsp; D. Dr Amaka</p>
                  <p><strong>5.</strong> The anaesthetist was<br/>A. Dr Ahmad &nbsp;&nbsp; B. Dr Eze &nbsp;&nbsp; C. Dr Amaka &nbsp;&nbsp; D. Dr John Kayode</p>
                  <p><strong>6.</strong> The operation lasted<br/>A. three hours &nbsp;&nbsp; B. five hours &nbsp;&nbsp; C. four hours &nbsp;&nbsp; D. seven hours</p>
                  <p><strong>7.</strong> Ade told Mrs Deji that the pain she caused had<br/>A. ruined his life &nbsp;&nbsp; B. been forgotten completely &nbsp;&nbsp; C. made him avoid her &nbsp;&nbsp; D. contributed to his growth</p>
                  <p><strong>8.</strong> The message at the end of the novel came from<br/>A. Jerry &nbsp;&nbsp; B. David &nbsp;&nbsp; C. Jimmy &nbsp;&nbsp; D. Mr Fredrick</p>
                </div>
              </div>

              {/* Mock Test */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-virtue-brown mb-3">Mock Test: 40 Mixed Questions</h3>
                <p className="text-sm text-virtue-brown/70 italic mb-4">Time yourself: 25 minutes. These are practice questions set for The Virtue College, not JAMB past questions.</p>
                <div className="space-y-3 text-virtue-brown/90">
                  <p><strong>1.</strong> The narrator of the novel is<br/>A. Samuel Adekoya &nbsp;&nbsp; B. Mr Nagoma &nbsp;&nbsp; C. Simi &nbsp;&nbsp; D. Ade Deji</p>
                  <p><strong>2.</strong> The pair of words that best captures the title's movement is<br/>A. pain to strength &nbsp;&nbsp; B. fame to silence &nbsp;&nbsp; C. youth to old age &nbsp;&nbsp; D. wealth to poverty</p>
                  <p><strong>3.</strong> Which event happens first?<br/>A. Ade meets Mr Fredrick in his library &nbsp;&nbsp; B. Ade learns graphic design &nbsp;&nbsp; C. Ade is evicted &nbsp;&nbsp; D. Ade records Dominic</p>
                  <p><strong>4.</strong> Which event comes immediately after Ade's eviction in the plot?<br/>A. the prison visit &nbsp;&nbsp; B. his adoption &nbsp;&nbsp; C. his search for work &nbsp;&nbsp; D. the trial</p>
                  <p><strong>5.</strong> Ade's father and the hunter story both teach<br/>A. the value of determined discipline &nbsp;&nbsp; B. the need for revenge &nbsp;&nbsp; C. the danger of education &nbsp;&nbsp; D. the power of luck</p>
                  <p><strong>6.</strong> Mrs Deji's dominance at home is linked chiefly to her<br/>A. age &nbsp;&nbsp; B. higher income &nbsp;&nbsp; C. royal birth &nbsp;&nbsp; D. family size</p>
                  <p><strong>7.</strong> The receipt episode mainly shows Mrs Deji's<br/>A. love of cooking &nbsp;&nbsp; B. poverty &nbsp;&nbsp; C. control over Ade's earnings &nbsp;&nbsp; D. forgetfulness</p>
                  <p><strong>8.</strong> Simi can best be described as<br/>A. envious &nbsp;&nbsp; B. proud &nbsp;&nbsp; C. indifferent &nbsp;&nbsp; D. loyal</p>
                  <p><strong>9.</strong> David's attitude to Ade is mostly<br/>A. protective &nbsp;&nbsp; B. admiring &nbsp;&nbsp; C. hostile &nbsp;&nbsp; D. fearful</p>
                  <p><strong>10.</strong> Fredrick's advice on reading was to<br/>A. read only at weekends &nbsp;&nbsp; B. wait for Uncle Deji &nbsp;&nbsp; C. read all night &nbsp;&nbsp; D. read a little every day</p>
                  <p><strong>11.</strong> "Those who tell their stories with their scars" are people who have<br/>A. refused to speak &nbsp;&nbsp; B. healed and can inspire &nbsp;&nbsp; C. sought pity &nbsp;&nbsp; D. forgotten the past</p>
                  <p><strong>12.</strong> Ade's refusal of Jerry mainly reveals his<br/>A. integrity &nbsp;&nbsp; B. jealousy &nbsp;&nbsp; C. timidity &nbsp;&nbsp; D. greed</p>
                  <p><strong>13.</strong> Nagoma's kindness to Ade shows that goodwill<br/>A. depends on family ties &nbsp;&nbsp; B. requires payment &nbsp;&nbsp; C. is found only among the rich &nbsp;&nbsp; D. crosses ethnic lines</p>
                  <p><strong>14.</strong> The statement that people should not be judged by their covers warns against<br/>A. reading widely &nbsp;&nbsp; B. trusting friends &nbsp;&nbsp; C. judging by appearance &nbsp;&nbsp; D. wearing old shoes</p>
                  <p><strong>15.</strong> Zani is linked with the theme of<br/>A. forgiveness &nbsp;&nbsp; B. betrayal &nbsp;&nbsp; C. orphanhood &nbsp;&nbsp; D. time management</p>
                  <p><strong>16.</strong> Dominic's manner in court when the clear recording was played showed<br/>A. shame and tension &nbsp;&nbsp; B. indifference to the end &nbsp;&nbsp; C. joy &nbsp;&nbsp; D. gratitude</p>
                  <p><strong>17.</strong> Jide's image of many dreams lost with one soul stresses<br/>A. the joy of fame &nbsp;&nbsp; B. the cost of funerals &nbsp;&nbsp; C. the failure of courts &nbsp;&nbsp; D. the wide effect of wrongdoing</p>
                  <p><strong>18.</strong> Adoption gives Ade chiefly<br/>A. a journey abroad &nbsp;&nbsp; B. a share of Jerry's money &nbsp;&nbsp; C. a family and a renewed education &nbsp;&nbsp; D. political office</p>
                  <p><strong>19.</strong> The hospital is described as serving people with<br/>A. broken limbs &nbsp;&nbsp; B. visual impairments &nbsp;&nbsp; C. heart disease &nbsp;&nbsp; D. addiction</p>
                  <p><strong>20.</strong> Mrs Bunmi's graduation photograph with Ade suggests<br/>A. pride and a fulfilled purpose &nbsp;&nbsp; B. regret &nbsp;&nbsp; C. rivalry &nbsp;&nbsp; D. loneliness</p>
                  <p><strong>21.</strong> The "formative phase" refers to<br/>A. old age &nbsp;&nbsp; B. the length of a trial &nbsp;&nbsp; C. the period of surgery &nbsp;&nbsp; D. one's tender, impressionable years</p>
                  <p><strong>22.</strong> Ade's meeting with Simi is most ironic because she is now<br/>A. a prison officer &nbsp;&nbsp; B. hawking drinks as he once did &nbsp;&nbsp; C. a surgeon &nbsp;&nbsp; D. his lawyer</p>
                  <p><strong>23.</strong> The phrase "Home Away from Home" refers to Jimmy's<br/>A. hospital &nbsp;&nbsp; B. orphanage &nbsp;&nbsp; C. prison &nbsp;&nbsp; D. uncle's house</p>
                  <p><strong>24.</strong> "You don't fight habit, you change habit" means one should<br/>A. substitute a good practice &nbsp;&nbsp; B. move house only &nbsp;&nbsp; C. punish oneself &nbsp;&nbsp; D. keep naming the vice</p>
                  <p><strong>25.</strong> Jerry's cry at the end of the visit expresses<br/>A. relief &nbsp;&nbsp; B. anger at Ade &nbsp;&nbsp; C. regret &nbsp;&nbsp; D. triumph</p>
                  <p><strong>26.</strong> The first hospital scene and the surgery chapter are linked by<br/>A. a robbery &nbsp;&nbsp; B. a court case &nbsp;&nbsp; C. a school contest &nbsp;&nbsp; D. fear of losing a parent</p>
                  <p><strong>27.</strong> Ade asked Simi to keep his identity secret<br/>A. throughout the surgery &nbsp;&nbsp; B. until Jimmy's release &nbsp;&nbsp; C. for one year &nbsp;&nbsp; D. until the next trial</p>
                  <p><strong>28.</strong> Mrs Deji's recovery of sight was<br/>A. impossible &nbsp;&nbsp; B. gradual &nbsp;&nbsp; C. instant &nbsp;&nbsp; D. complete before surgery</p>
                  <p><strong>29.</strong> Which character says he wishes he had helped?<br/>A. Fredrick &nbsp;&nbsp; B. Jerry &nbsp;&nbsp; C. Uncle Deji &nbsp;&nbsp; D. David</p>
                  <p><strong>30.</strong> Which is an example of a story within the story?<br/>A. the fearless hunter &nbsp;&nbsp; B. the car journey &nbsp;&nbsp; C. the court verdict &nbsp;&nbsp; D. the autopsy</p>
                  <p><strong>31.</strong> The novel is told mainly in the<br/>A. third person omniscient &nbsp;&nbsp; B. form of letters &nbsp;&nbsp; C. second person &nbsp;&nbsp; D. first person</p>
                  <p><strong>32.</strong> The drummer episode prepares the reader for Ade's<br/>A. trial testimony &nbsp;&nbsp; B. choice of eye medicine &nbsp;&nbsp; C. drinks business &nbsp;&nbsp; D. career in music</p>
                  <p><strong>33.</strong> The word "calumny" in the recording episode means<br/>A. loud noise &nbsp;&nbsp; B. legal victory &nbsp;&nbsp; C. false and damaging accusation &nbsp;&nbsp; D. sworn statement</p>
                  <p><strong>34.</strong> "Serendipity" best describes Ade's<br/>A. chance capture of the confession &nbsp;&nbsp; B. planned study timetable &nbsp;&nbsp; C. choice of graphic design &nbsp;&nbsp; D. adoption papers</p>
                  <p><strong>35.</strong> Which pair are lawyers?<br/>A. Eze and Ahmad &nbsp;&nbsp; B. Tony Otche and Jide Bode &nbsp;&nbsp; C. Duke and Otche &nbsp;&nbsp; D. Gideon and Moses</p>
                  <p><strong>36.</strong> Which pair are mentors to Ade?<br/>A. Jerry and Moses &nbsp;&nbsp; B. David and Dominic &nbsp;&nbsp; C. Zani and Margret &nbsp;&nbsp; D. Fredrick and Bunmi</p>
                  <p><strong>37.</strong> The sum Ade himself earned from selling drinks toward the laptop was<br/>A. ₦5,000 &nbsp;&nbsp; B. ₦6,000 &nbsp;&nbsp; C. ₦30,000 &nbsp;&nbsp; D. ₦9,000</p>
                  <p><strong>38.</strong> What had Ade not yet done when he rested at the orphanage?<br/>A. been accused &nbsp;&nbsp; B. learnt graphic design &nbsp;&nbsp; C. met Mr Nagoma &nbsp;&nbsp; D. met Mr Fredrick</p>
                  <p><strong>39.</strong> Mrs Deji's misfortunes at the end include<br/>A. being jailed &nbsp;&nbsp; B. being duped in her business &nbsp;&nbsp; C. losing a court appointment as judge &nbsp;&nbsp; D. emigrating</p>
                  <p><strong>40.</strong> The most suitable lesson of the whole novel is that<br/>A. hardship can be turned into service &nbsp;&nbsp; B. wealth should be gained quickly &nbsp;&nbsp; C. revenge brings peace &nbsp;&nbsp; D. talent needs no discipline</p>
                </div>
              </div>
            </section>

            {/* ============ PART 8 ============ */}
            <section id="part-8" className="scroll-mt-24 pt-8 border-t-2 border-virtue-orange/20">
              <h2 className="text-2xl font-bold text-virtue-brown border-b-2 border-virtue-orange pb-2 mb-6">Part 8: Answer Key</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 1</h3>
                  <p className="text-sm text-virtue-brown/90">1-D &nbsp; 2-C &nbsp; 3-A &nbsp; 4-B &nbsp; 5-A &nbsp; 6-B &nbsp; 7-C &nbsp; 8-D</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 2</h3>
                  <p className="text-sm text-virtue-brown/90">1-C &nbsp; 2-A &nbsp; 3-B &nbsp; 4-D &nbsp; 5-A &nbsp; 6-B &nbsp; 7-C &nbsp; 8-D</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 3</h3>
                  <p className="text-sm text-virtue-brown/90">1-D &nbsp; 2-C &nbsp; 3-B &nbsp; 4-A &nbsp; 5-C &nbsp; 6-D &nbsp; 7-B &nbsp; 8-A</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 4</h3>
                  <p className="text-sm text-virtue-brown/90">1-C &nbsp; 2-B &nbsp; 3-D &nbsp; 4-A &nbsp; 5-D &nbsp; 6-A &nbsp; 7-B &nbsp; 8-C</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 5</h3>
                  <p className="text-sm text-virtue-brown/90">1-D &nbsp; 2-A &nbsp; 3-B &nbsp; 4-C &nbsp; 5-A &nbsp; 6-B &nbsp; 7-C &nbsp; 8-D</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 6</h3>
                  <p className="text-sm text-virtue-brown/90">1-D &nbsp; 2-C &nbsp; 3-A &nbsp; 4-B &nbsp; 5-C &nbsp; 6-B &nbsp; 7-D &nbsp; 8-A</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 7</h3>
                  <p className="text-sm text-virtue-brown/90">1-B &nbsp; 2-C &nbsp; 3-D &nbsp; 4-A &nbsp; 5-C &nbsp; 6-B &nbsp; 7-D &nbsp; 8-A</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 8</h3>
                  <p className="text-sm text-virtue-brown/90">1-A &nbsp; 2-B &nbsp; 3-C &nbsp; 4-D &nbsp; 5-A &nbsp; 6-C &nbsp; 7-B &nbsp; 8-D</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 9</h3>
                  <p className="text-sm text-virtue-brown/90">1-A &nbsp; 2-B &nbsp; 3-C &nbsp; 4-D &nbsp; 5-A &nbsp; 6-C &nbsp; 7-D &nbsp; 8-B</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 10</h3>
                  <p className="text-sm text-virtue-brown/90">1-A &nbsp; 2-B &nbsp; 3-D &nbsp; 4-C &nbsp; 5-A &nbsp; 6-C &nbsp; 7-B &nbsp; 8-D</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-virtue-brown mb-2">Chapter 11</h3>
                  <p className="text-sm text-virtue-brown/90">1-D &nbsp; 2-C &nbsp; 3-B &nbsp; 4-A &nbsp; 5-A &nbsp; 6-B &nbsp; 7-D &nbsp; 8-C</p>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-virtue-brown mt-8 mb-3">Mock Test: 40 Mixed Questions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-virtue-brown/90">
                <div className="space-y-1">
                  <p>1-D &nbsp; 2-A &nbsp; 3-B &nbsp; 4-C &nbsp; 5-A</p>
                  <p>6-B &nbsp; 7-C &nbsp; 8-D &nbsp; 9-C &nbsp; 10-D</p>
                  <p>11-B &nbsp; 12-A &nbsp; 13-D &nbsp; 14-C &nbsp; 15-B</p>
                  <p>16-A &nbsp; 17-D &nbsp; 18-C &nbsp; 19-B &nbsp; 20-A</p>
                </div>
                <div className="space-y-1">
                  <p>21-D &nbsp; 22-B &nbsp; 23-C &nbsp; 24-A &nbsp; 25-C</p>
                  <p>26-D &nbsp; 27-A &nbsp; 28-B &nbsp; 29-C &nbsp; 30-A</p>
                  <p>31-D &nbsp; 32-B &nbsp; 33-C &nbsp; 34-A &nbsp; 35-B</p>
                  <p>36-D &nbsp; 37-D &nbsp; 38-C &nbsp; 39-B &nbsp; 40-A</p>
                </div>
              </div>
            </section>

          </div>
        </main>
      </div>
    </div>
  );
}