type ThreeColumnRow = {
  col1: string;
  col2: string;
  col3: string;
};

type CombatRow = {
  col1: string;
  col2: string;
  col3: string;
};

type FourColumnRow = {
  col1: string;
  col2: string;
  col3: string;
  col4: string;
};

type SixColumnRow = {
  col1: string;
  col2: string;
  col3: string;
  col4: string;
  col5: string;
  col6: string;
};

const coreResources: ThreeColumnRow[] = [
  { col1: "Vital Points (VP)", col2: "100", col3: "Physical health. Reaches 0 = Incapacitated." },
  { col1: "Mana Points (MP)", col2: "Varies by Capacity stat", col3: "Fuel for Circle 1-5 spells. Recovers on rest." },
  { col1: "Prism Points (PP)", col2: "Varies by Capacity stat", col3: "Fuel for Circle 6-9 spells. Slow recovery. Overuse draws from VP." },
  { col1: "Actions per Turn", col2: "1", col3: "Attack, Cast, Use Item, Interact" },
  { col1: "Reactions per Round", col2: "1", col3: "Parry, Block, Counter, Resist" },
  { col1: "Movement per Turn", col2: "1", col3: "Free. Does not consume Action unless Dashing." },
];

const attackRolls: CombatRow[] = [
  { col1: "1", col2: "Critical Fail - Fumble", col3: "0 damage. Caster/attacker suffers a minor consequence (dropped guard, stumble, exposed)." },
  { col1: "2-9", col2: "Miss", col3: "0 damage" },
  { col1: "10-14", col2: "Graze", col3: "25% of base weapon damage" },
  { col1: "15-17", col2: "Partial Hit", col3: "50% of base weapon damage" },
  { col1: "18-19", col2: "Full Hit", col3: "100% of base weapon damage" },
  { col1: "20", col2: "Critical Hit", col3: "100% damage + 1 Critical Bonus Effect (see below)" },
];

const criticalEffects: CombatRow[] = [
  { col1: "1", col2: "Knockback", col3: "Push target 1 zone away. If against wall, add 5 VP damage." },
  { col1: "2", col2: "Bleed", col3: "Target takes 5 VP damage at start of each of their turns for 3 turns." },
  { col1: "3", col2: "Stun", col3: "Target loses their next Action. Reaction still available." },
  { col1: "4", col2: "Guard Break", col3: "Target cannot Parry or Block the next attack against them." },
  { col1: "5", col2: "Disarm", col3: "Target drops held weapon or item. Must use Action to recover it." },
  { col1: "6", col2: "Expose", col3: "Target's next incoming attack is treated as a Critical automatically." },
];

const defenseChart: CombatRow[] = [
  { col1: "Parry", col2: "1-9", col3: "Fail - full damage lands" },
  { col1: "Parry", col2: "10-14", col3: "Partial - reduce damage by 25%" },
  { col1: "Parry", col2: "15-17", col3: "Success - reduce damage by 50%" },
  { col1: "Parry", col2: "18-19", col3: "Full - negate all damage" },
  { col1: "Parry", col2: "20", col3: "Perfect Counter - negate all damage, deal 50% of incoming damage back" },
  { col1: "Block", col2: "Any", col3: "Automatic 50% reduction. No roll. Lose next Movement." },
  { col1: "Dodge", col2: "15+", col3: "Negate all damage. Requires Light Armor or Unarmored." },
];

const weaponChart: FourColumnRow[] = [
  { col1: "Dagger", col2: "8", col3: "Piercing", col4: "Can be thrown (10 damage at range, no Parry possible)" },
  { col1: "Short Sword", col2: "10", col3: "Slashing", col4: "Fast - grants +2 to Attack Roll" },
  { col1: "Sword", col2: "12", col3: "Slashing", col4: "Standard sidearm" },
  { col1: "Spear", col2: "14", col3: "Piercing", col4: "Reach - can attack before enemy closes distance" },
  { col1: "Bow", col2: "10", col3: "Piercing", col4: "Ranged. No melee Parry against it - Block or Dodge only" },
  { col1: "Crossbow", col2: "13", col3: "Piercing", col4: "Ranged. Reload costs 1 Action" },
  { col1: "Battleaxe", col2: "15", col3: "Slashing", col4: "On hit, ignore 3 armor damage reduction" },
  { col1: "Greatsword", col2: "18", col3: "Slashing", col4: "Two-handed. Cannot carry a shield" },
  { col1: "Heavy Weapon (Maul/Warhammer)", col2: "20", col3: "Blunt", col4: "On hit, target must resist Stun (d20 ≥ 12 or lose next Action)" },
  { col1: "Unarmed", col2: "4", col3: "Blunt", col4: "Grapple available on Critical Hit instead of standard bonus" },
];

const manaCircles: SixColumnRow[] = [
  { col1: "1", col2: "Novice", col3: "5", col4: "1 MP", col5: "0 VP", col6: "None" },
  { col1: "2", col2: "Apprentice", col3: "10", col4: "2 MP", col5: "0 VP", col6: "None" },
  { col1: "3", col2: "Mage", col3: "18", col4: "4 MP", col5: "0 VP", col6: "None" },
  { col1: "4", col2: "Arcanist", col3: "25", col4: "7 MP", col5: "0 VP", col6: "Triggered by 5+ casts per round" },
  { col1: "5", col2: "Magnus", col3: "35", col4: "12 MP", col5: "0 VP", col6: "Triggered by 3+ casts per round" },
];

const prismCircles: SixColumnRow[] = [
  { col1: "6", col2: "Archmage", col3: "50", col4: "8 PP", col5: "12 VP", col6: "Triggered by 2+ casts per round" },
  { col1: "7", col2: "Grand Sage", col3: "65", col4: "14 PP", col5: "20 VP", col6: "Every cast triggers check" },
  { col1: "8", col2: "Grand Paragon", col3: "80", col4: "20 PP", col5: "30 VP", col6: "Every cast triggers check at Disadvantage" },
  { col1: "9", col2: "Ascendant", col3: "100", col4: "30 PP", col5: "45 VP", col6: "Automatic Stage 2 Mana Sickness on cast" },
];

const sicknessRows: SixColumnRow[] = [
  { col1: "Stage 1 - Mana Sickness", col2: "Initial trigger", col3: "-5 VP/turn", col4: "-10%", col5: "3 turns", col6: "Rest between encounters" },
  { col1: "Stage 2 - Hallucinations", col2: "Cast during Stage 1", col3: "-8 VP/turn", col4: "-25%. Spell may misfire on roll ≤ 5.", col5: "5 turns", col6: "Full rest" },
  { col1: "Stage 3 - Memory Bleed", col2: "Cast during Stage 2", col3: "-10 VP/turn", col4: "-40%. Pillar penalties apply.", col5: "Remainder of encounter", col6: "Extended rest + treatment" },
  { col1: "Stage 4 - Internal Decay", col2: "Persistent overuse across sessions", col3: "Passive VP ceiling reduced by 10", col4: "-50%", col5: "Permanent until treated", col6: "Alchemical intervention" },
  { col1: "Stage 5 - Mana Fracture", col2: "Critical overuse event", col3: "-", col4: "Cannot cast any spells", col5: "Permanent", col6: "No recovery" },
  { col1: "Stage 6 - Death", col2: "VP reaches 0 during Stage 3+", col3: "-", col4: "-", col5: "-", col6: "-" },
];

const runeResistance: CombatRow[] = [
  { col1: "None / Mundane", col2: "-", col3: "Full effect - no resistance possible" },
  { col1: "Low (Circle 1-2 equivalent)", col2: "Roll d20", col3: "≤ 12 = Full effect. 13+ = Partial (50%)." },
  { col1: "Medium (Circle 3-5 equivalent)", col2: "Roll d20", col3: "≤ 7 = Full. 8-15 = Partial. 16+ = Null." },
  { col1: "High (Circle 6-8 equivalent)", col2: "Roll d20", col3: "≤ 3 = Partial only. 4+ = Null." },
  { col1: "Prism-level (Circle 9)", col2: "-", col3: "Automatic Null. Rune does not land." },
];

const armorRows: FourColumnRow[] = [
  { col1: "Unarmored", col2: "0", col3: "Full + Dodge available", col4: "Can attempt Dodge reaction (d20 ≥ 15)" },
  { col1: "Light Armor", col2: "-2 per hit", col3: "Full", col4: "Dodge available (d20 ≥ 17)" },
  { col1: "Medium Armor", col2: "-4 per hit", col3: "Standard", col4: "No Dodge. Parry and Block available." },
  { col1: "Heavy Armor", col2: "-7 per hit", col3: "Reduced (no Dash)", col4: "No Dodge. Block damage reduction increases to 60%." },
  { col1: "Shield", col2: "+2 to Block reduction", col3: "-", col4: "Stacks with armor. Cannot use two-handed weapons." },
];

const statusRows: FourColumnRow[] = [
  { col1: "Burn", col2: "5 VP/turn", col3: "-", col4: "Action to extinguish, or water-based effect" },
  { col1: "Bleed", col2: "5 VP after every Action taken", col3: "-", col4: "Alchemical bandage or healing spell" },
  { col1: "Freeze", col2: "-", col3: "Cannot Move or Dash", col4: "Takes 10 fire damage to break, or 2 turns" },
  { col1: "Shock", col2: "-", col3: "Cannot use Reaction for 1 round", col4: "Ends next turn automatically" },
  { col1: "Stun", col2: "-", col3: "Loses next Action", col4: "Ends next turn automatically" },
  { col1: "Fear", col2: "-", col3: "-3 to all rolls. Cannot willingly approach source.", col4: "Source defeated or Willpower check (d20 ≥ 14)" },
  { col1: "Mana Burn", col2: "-", col3: "Cannot cast Circle 4+ for 2 turns", col4: "Potion or rest" },
  { col1: "Exposed", col2: "-", col3: "Next incoming hit is auto-Critical", col4: "Cleared after the triggered hit lands" },
  { col1: "Poisoned", col2: "3 VP/turn, escalates by 1 each turn", col3: "-2 to all rolls", col4: "Antidote or Alchemical intervention" },
];

const enemyScaling: FourColumnRow[] = [
  { col1: "Standard Enemy", col2: "40-80", col3: "1", col4: "No special rules" },
  { col1: "Elite Enemy", col2: "120-180", col3: "1 + 1 Reaction", col4: "May have a Class ability (e.g., casting, rune use)" },
  { col1: "Mini-Boss", col2: "250", col3: "1 + 1 Reaction", col4: "Phase threshold at 50% VP - changes behavior" },
  { col1: "Elite Boss", col2: "450", col3: "2 + 1 Reaction", col4: "Phase threshold at 60% and 25% VP" },
  { col1: "Major Boss", col2: "750", col3: "2 + 2 Reactions", col4: "Immune to 1 status effect. Aura effect active." },
  { col1: "Final Boss", col2: "1100", col3: "3 + 2 Reactions", col4: "Full phase system. Unique mechanics per phase. Immune to Mana Fracture effects." },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
      {children}
    </p>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.58rem]">
      {children}
    </h3>
  );
}

export default function ArcflowCombatPage() {
  return (
    <main className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-10 sm:space-y-12">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <SectionLabel>FIELD MANUAL</SectionLabel>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            Arcflow Combat System
          </h2>
          <p className="max-w-[46rem] text-[0.84rem] leading-6 text-accent-secondary sm:text-[0.92rem] sm:leading-7">
            Turn resolution, damage flow, resistance logic, status handling,
            armor interaction, and encounter scaling for active play.
          </p>
        </header>

        <section className="space-y-4">
          <div className="space-y-2">
            <SectionLabel>RESOURCE INDEX</SectionLabel>
            <SectionHeading id="core-resources">Core Resources</SectionHeading>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Resource</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Value</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Notes</th>
                </tr>
              </thead>
              <tbody>
                {coreResources.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>TURN LOGIC</SectionLabel>
            <SectionHeading id="turn-structure-the-core-loop">
              Turn Structure - The Core Loop
            </SectionHeading>
          </div>
          <pre className="overflow-x-auto rounded-sm border border-accent-secondary px-4 py-4 text-[0.76rem] leading-6 text-text-primary sm:text-[0.82rem] sm:leading-7">
{`START OF TURN
    └── Declare Action
          ├── Physical Attack    → Roll d20 (Attack Roll Chart)
          ├── Cast Spell         → Pay MP/PP → Roll d20 (Magic Accuracy)
          ├── Runic Invocation   → No roll — target resists with Capacity check
          └── Use Item / Interact

REACTION WINDOW (Target's turn)
    └── Declare Reaction
          ├── Parry              → Roll d20 (Defense Chart)
          ├── Block              → Automatic 50% reduction, lose next Movement
          ├── Resist (Rune/Magic)→ Capacity check vs. caster's Comprehension
          └── None               → Full damage applied

CONSEQUENCE PHASE
    └── Apply all damage, status effects, and caster costs
          ├── Physical:  VP loss on target
          ├── Spell:     MP/PP drain on caster + mana sickness check if applicable
          └── Rune:      Resistance roll determines full / partial / null effect`}
          </pre>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>OFFENSE</SectionLabel>
            <SectionHeading id="attack-roll-chart-d20">Attack Roll Chart (d20)</SectionHeading>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Roll</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Result</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Damage Applied</th>
                </tr>
              </thead>
              <tbody>
                {attackRolls.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>CRITICAL EFFECTS</SectionLabel>
            <SectionHeading id="critical-bonus-effects">Critical Bonus Effects</SectionHeading>
          </div>
          <p>Roll d6 on Critical Hit, or choose if a class ability allows it.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Roll</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Effect</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Mechanical Effect</th>
                </tr>
              </thead>
              <tbody>
                {criticalEffects.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>REACTION PHASE</SectionLabel>
            <SectionHeading id="defense-chart-reaction-phase-d20">
              Defense Chart (Reaction Phase - d20)
            </SectionHeading>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Declaration</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Roll</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Result</th>
                </tr>
              </thead>
              <tbody>
                {defenseChart.map((row, index) => (
                  <tr key={`${row.col1}-${row.col2}-${index}`}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <blockquote className="border-l-4 border-accent-secondary pl-4 italic text-[0.8rem] leading-6 text-accent-secondary sm:pl-5 sm:text-[0.88rem] sm:leading-7">
            Note: If the attacker rolled a Critical Fail (1), the target&apos;s
            Reaction is automatically a Perfect Counter regardless of their
            roll.
          </blockquote>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>WEAPON INDEX</SectionLabel>
            <SectionHeading id="weapon-damage-chart">Weapon Damage Chart</SectionHeading>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[42rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Weapon</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Base Damage</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Damage Type</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Notes</th>
                </tr>
              </thead>
              <tbody>
                {weaponChart.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>SPELL DAMAGE</SectionLabel>
            <SectionHeading id="magic-system-casting-chart">
              Magic System - Casting Chart
            </SectionHeading>
          </div>
          <div className="space-y-3">
            <h4 className="font-headings text-[1.08rem] tracking-[0.01em] sm:text-[1.18rem]">
              Circles 1-5 (Mana)
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] border-collapse border border-accent-secondary">
                <thead>
                  <tr>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Circle</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Title</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Base Damage</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">MP Cost</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Caster VP Cost</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Mana Sickness Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {manaCircles.map((row) => (
                    <tr key={row.col1}>
                      <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col4}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col5}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col6}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="font-headings text-[1.08rem] tracking-[0.01em] sm:text-[1.18rem]">
              Circles 6-9 (Prism)
            </h4>
            <p>
              Prism spells draw on refined internal mana. If PP is exhausted,
              spells drain VP directly.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] border-collapse border border-accent-secondary">
                <thead>
                  <tr>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Circle</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Title</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Base Damage</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">PP Cost</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">VP Cost (if PP empty)</th>
                    <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Mana Sickness Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {prismCircles.map((row) => (
                    <tr key={row.col1}>
                      <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col4}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col5}</td>
                      <td className="border border-accent-secondary px-4 py-3 align-top">{row.col6}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <blockquote className="border-l-4 border-accent-secondary pl-4 italic text-[0.8rem] leading-6 text-accent-secondary sm:pl-5 sm:text-[0.88rem] sm:leading-7">
            Magic Accuracy: All spells require an Attack Roll (d20) to hit a
            resisting target. Unwilling targets or hazardous terrain spells do
            not require a roll.
          </blockquote>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>OVERUSE PENALTIES</SectionLabel>
            <SectionHeading id="mana-sickness-progression">
              Mana Sickness - Progression
            </SectionHeading>
          </div>
          <p>
            When the Sickness trigger is met, roll d6 at the end of the
            Consequence Phase.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[56rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Stage</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Trigger</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Per-Turn VP Drain</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Magic Damage</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Duration</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Recovery</th>
                </tr>
              </thead>
              <tbody>
                {sicknessRows.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col4}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col5}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col6}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <blockquote className="border-l-4 border-accent-secondary pl-4 italic text-[0.8rem] leading-6 text-accent-secondary sm:pl-5 sm:text-[0.88rem] sm:leading-7">
            Mana Misfire (Stage 2+): On a roll of 1-5 during casting, the spell
            fires in a random direction or hits an unintended target. Roll d4
            for direction.
          </blockquote>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>RUNIC RESOLUTION</SectionLabel>
            <SectionHeading id="runic-invocation-resistance-system">
              Runic Invocation - Resistance System
            </SectionHeading>
          </div>
          <p>
            Rune spells do not use the standard Attack Roll. They resolve
            through a Resistance check.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Target&apos;s Mana Capacity</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Check</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Resistance Result</th>
                </tr>
              </thead>
              <tbody>
                {runeResistance.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <blockquote className="border-l-4 border-accent-secondary pl-4 italic text-[0.8rem] leading-6 text-accent-secondary sm:pl-5 sm:text-[0.88rem] sm:leading-7">
            Ancient Rune vs Self-Made Rune: Ancient rune effects use the table
            above as written. Self-made rune effects treat the target&apos;s
            Capacity as one tier higher for resistance purposes.
          </blockquote>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>DEFENSIVE EQUIPMENT</SectionLabel>
            <SectionHeading id="armor-chart">Armor Chart</SectionHeading>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[42rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Armor Type</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Damage Reduction</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Movement</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Special</th>
                </tr>
              </thead>
              <tbody>
                {armorRows.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <blockquote className="border-l-4 border-accent-secondary pl-4 italic text-[0.8rem] leading-6 text-accent-secondary sm:pl-5 sm:text-[0.88rem] sm:leading-7">
            Armor vs. Magic: Armor damage reduction does not apply to Circle 4+
            spells or Runic invocations unless the armor is specifically
            enchanted.
          </blockquote>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>STATUS INDEX</SectionLabel>
            <SectionHeading id="status-effects">Status Effects</SectionHeading>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[44rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Status</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">VP Effect</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Action Effect</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Cleared By</th>
                </tr>
              </thead>
              <tbody>
                {statusRows.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>ENCOUNTER SCALING</SectionLabel>
            <SectionHeading id="enemy-scaling">Enemy Scaling</SectionHeading>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[42rem] border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Tier</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">VP</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Actions/Turn</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Special</th>
                </tr>
              </thead>
              <tbody>
                {enemyScaling.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <blockquote className="border-l-4 border-accent-secondary pl-4 italic text-[0.8rem] leading-6 text-accent-secondary sm:pl-5 sm:text-[0.88rem] sm:leading-7">
            Phase Threshold: When a boss crosses a VP threshold, they
            immediately take a free Action outside of normal turn order and may
            change elemental affinity, gain new Critical effects, or remove
            status ailments.
          </blockquote>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <SectionLabel>ROUND SUMMARY</SectionLabel>
            <SectionHeading id="quick-combat-reference">
              Quick Combat Reference
            </SectionHeading>
          </div>
          <pre className="overflow-x-auto rounded-sm border border-accent-secondary px-4 py-4 text-[0.76rem] leading-6 text-text-primary sm:text-[0.82rem] sm:leading-7">
{`YOUR TURN
  1. Declare Action (Attack / Cast / Invoke / Item)
  2. Pay resource cost (MP, PP, or VP if depleted)
  3. Roll d20 if applicable
  4. Resolve hit tier (Miss / Graze / Partial / Hit / Critical)
  5. On Critical: roll d6 for Bonus Effect

REACTION WINDOW
  6. Target declares Parry / Block / Dodge / Resist
  7. Resolve defense roll if Parrying

CONSEQUENCE PHASE
  8. Apply final damage after armor reduction
  9. Apply status effects
  10. Caster checks Mana Sickness trigger if applicable
  11. Clear expired statuses
  12. Advance to next combatant`}
          </pre>
        </section>
      </article>
    </main>
  );
}
