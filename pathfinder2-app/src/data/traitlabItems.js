// 48 TraitLab™-style statements — 3 per trait (16 traits), mix of positive/negative items
// to reduce acquiescence bias, following the test manual's balanced item design principle.
// traitIndex corresponds to the order in TRAITLAB_TRAITS.

export const TRAITLAB_ITEMS = [
  // Empathetic (0)
  { id: 'tl1', text: 'I notice when a teammate is struggling, even if they say nothing.', traitIndex: 0, reverse: false },
  { id: 'tl2', text: "I find it hard to see things from someone else's point of view.", traitIndex: 0, reverse: true },
  { id: 'tl3', text: 'People often come to me when they need someone to listen.', traitIndex: 0, reverse: false },
  // Modest (1)
  { id: 'tl4', text: 'I prefer to let my work speak for itself rather than promote it.', traitIndex: 1, reverse: false },
  { id: 'tl5', text: 'I like making sure others know about my achievements.', traitIndex: 1, reverse: true },
  { id: 'tl6', text: "I'm comfortable admitting when something isn't my strength.", traitIndex: 1, reverse: false },
  // Achievement Oriented (2)
  { id: 'tl7', text: 'I set ambitious goals for myself and push to exceed them.', traitIndex: 2, reverse: false },
  { id: 'tl8', text: 'I tend to settle for "good enough" rather than aim higher.', traitIndex: 2, reverse: true },
  { id: 'tl9', text: 'Challenging situations motivate me more than easy ones.', traitIndex: 2, reverse: false },
  // Reliable (3)
  { id: 'tl10', text: 'If I commit to a deadline, I deliver on it.', traitIndex: 3, reverse: false },
  { id: 'tl11', text: 'I sometimes let people down on things I said I would do.', traitIndex: 3, reverse: true },
  { id: 'tl12', text: 'Others can count on me to follow through.', traitIndex: 3, reverse: false },
  // Ethical (4)
  { id: 'tl13', text: 'I follow rules and procedures even when no one is watching.', traitIndex: 4, reverse: false },
  { id: 'tl14', text: "I'll bend the rules a little if it gets results faster.", traitIndex: 4, reverse: true },
  { id: 'tl15', text: 'Doing the right thing matters more to me than convenience.', traitIndex: 4, reverse: false },
  // Organised (5)
  { id: 'tl16', text: 'I plan my tasks and prioritise them before starting work.', traitIndex: 5, reverse: false },
  { id: 'tl17', text: 'My workspace and schedule tend to be a bit chaotic.', traitIndex: 5, reverse: true },
  { id: 'tl18', text: 'I keep track of deadlines and rarely miss them.', traitIndex: 5, reverse: false },
  // Decisive (6)
  { id: 'tl19', text: 'I make decisions quickly once I have enough information.', traitIndex: 6, reverse: false },
  { id: 'tl20', text: 'I often second-guess decisions after I have made them.', traitIndex: 6, reverse: true },
  { id: 'tl21', text: "I'm comfortable being the one who makes the final call.", traitIndex: 6, reverse: false },
  // Persuasive (7)
  { id: 'tl22', text: 'I can usually win people over to my point of view.', traitIndex: 7, reverse: false },
  { id: 'tl23', text: 'I struggle to convince others when they disagree with me.', traitIndex: 7, reverse: true },
  { id: 'tl24', text: "People tell me I'm convincing when I pitch an idea.", traitIndex: 7, reverse: false },
  // Directive (8)
  { id: 'tl25', text: 'I naturally take charge when a group needs direction.', traitIndex: 8, reverse: false },
  { id: 'tl26', text: 'I prefer to follow rather than lead a group.', traitIndex: 8, reverse: true },
  { id: 'tl27', text: "I'm comfortable giving others clear instructions.", traitIndex: 8, reverse: false },
  // Cooperative (9)
  { id: 'tl28', text: 'I work well with others, even when we disagree.', traitIndex: 9, reverse: false },
  { id: 'tl29', text: 'I find team conflict frustrating and avoid resolving it.', traitIndex: 9, reverse: true },
  { id: 'tl30', text: 'I adjust my approach to keep the team moving forward together.', traitIndex: 9, reverse: false },
  // Sociable (10)
  { id: 'tl31', text: 'I enjoy meeting new people and building a wide network.', traitIndex: 10, reverse: false },
  { id: 'tl32', text: 'Social events drain my energy more than they give me.', traitIndex: 10, reverse: true },
  { id: 'tl33', text: 'I find it easy to strike up conversation with strangers.', traitIndex: 10, reverse: false },
  // Socially Confident (11)
  { id: 'tl34', text: "I'm comfortable speaking in front of a large audience.", traitIndex: 11, reverse: false },
  { id: 'tl35', text: "I get anxious worrying about how others perceive me.", traitIndex: 11, reverse: true },
  { id: 'tl36', text: 'Presenting my ideas publicly does not faze me.', traitIndex: 11, reverse: false },
  // Emotionally Stable (12)
  { id: 'tl37', text: 'I stay calm and clear-headed under pressure.', traitIndex: 12, reverse: false },
  { id: 'tl38', text: 'My mood can swing quickly when things go wrong.', traitIndex: 12, reverse: true },
  { id: 'tl39', text: 'I recover quickly from setbacks without dwelling on them.', traitIndex: 12, reverse: false },
  // Explorative (13)
  { id: 'tl40', text: "I'm excited to try new approaches rather than stick with the familiar.", traitIndex: 13, reverse: false },
  { id: 'tl41', text: 'I prefer sticking to methods I already know work.', traitIndex: 13, reverse: true },
  { id: 'tl42', text: 'Change and novelty energise me rather than worry me.', traitIndex: 13, reverse: false },
  // Imaginative (14)
  { id: 'tl43', text: 'I often come up with original ideas that surprise others.', traitIndex: 14, reverse: false },
  { id: 'tl44', text: 'I find it hard to think outside conventional solutions.', traitIndex: 14, reverse: true },
  { id: 'tl45', text: "I'm known for unconventional or creative thinking.", traitIndex: 14, reverse: false },
  // Intellectual (15)
  { id: 'tl46', text: 'I enjoy abstract or theoretical discussions.', traitIndex: 15, reverse: false },
  { id: 'tl47', text: 'I lose interest quickly in complex, open-ended problems.', traitIndex: 15, reverse: true },
  { id: 'tl48', text: 'I like taking a big-picture view when solving problems.', traitIndex: 15, reverse: false },
];
