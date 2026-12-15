import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "../../components/ui/LanguageSwitcher";
import ThemeToggle from "../../components/ui/ThemeToggle";
import { useAuthStore } from "../../store/useAuthStore";
import { IS_FOR_PORTFOLIO } from "../../config/portfolio";
import { translateErrorCode } from "../../i18n/errorCodes";
import { useStartDemo } from "./useStartDemo";
import { AVAILABLE_TYPES } from "../builder/editor/questionTypeMeta";
import {
  AnalyticsVisual,
  BuilderVisual,
  ControlVisual,
  HeroVisual,
  LanguagesVisual,
  LogicVisual,
  OutcomeVisual,
  RouteVisual,
  ScoringVisual,
} from "./LandingVisuals";
import AppIcon from "../../components/ui/AppIcon";

// What the landing page promises: the types a user can pick in this deployment.
const QUESTION_TYPE_COUNT = AVAILABLE_TYPES.length;

const buttonPrimary =
  "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-on-solid shadow-sm transition-colors hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2";
const buttonSecondary =
  "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2";

function Section({
  id,
  tone = "white",
  children,
}: {
  id?: string;
  tone?: "white" | "tinted";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 border-b border-slate-200 py-16 sm:py-24 ${
        tone === "tinted" ? "bg-slate-100/60" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base text-slate-600 sm:text-lg">{text}</p>}
    </div>
  );
}

type Demo = ReturnType<typeof useStartDemo>;

// "Try the demo" (portfolio deployment): replaces the sign-up/log-in links, there are none there.
function DemoButton({
  demo,
  className,
  label,
  withArrow = false,
}: {
  demo: Demo;
  className: string;
  label: string;
  withArrow?: boolean;
}) {
  const { t } = useTranslation();
  const busy = demo.status === "starting" || demo.status === "waking";

  return (
    <button
      type="button"
      onClick={demo.start}
      disabled={busy}
      className={`${className} disabled:opacity-70 cursor-pointer`}
    >
      {busy ? t("landing.demo.starting") : label}
      {!busy && withArrow && <span aria-hidden="true">→</span>}
    </button>
  );
}

// What is happening behind the button: the server is waking up (a free host sleeps when idle) or
// the account could not be created.
function DemoStatus({ demo, light = false }: { demo: Demo; light?: boolean }) {
  const { t } = useTranslation();

  if (demo.status !== "waking" && demo.status !== "failed") return null;

  const text =
    demo.status === "waking"
      ? t("landing.demo.waking")
      : demo.errorCode
        ? translateErrorCode(t, demo.errorCode)
        : t("landing.demo.failed");

  return (
    <p
      role="status"
      className={`mt-4 text-sm font-medium ${
        demo.status === "failed"
          ? light
            ? "text-on-solid"
            : "text-rose-700"
          : light
            ? "text-on-solid/90"
            : "text-slate-600"
      }`}
    >
      {text}
    </p>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 font-bold text-slate-900">
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm text-on-solid"
      >
        <AppIcon name="layers" className="h-5 w-5" />
      </span>
      Quorvia
    </Link>
  );
}

function Header({ demo }: { demo: Demo }) {
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <nav
          aria-label={t("landing.nav.menu")}
          className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex"
        >
          <a href="#features" className="transition-colors hover:text-slate-900">
            {t("landing.nav.features")}
          </a>
          <a href="#use-cases" className="transition-colors hover:text-slate-900">
            {t("landing.nav.useCases")}
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-slate-900">
            {t("landing.nav.howItWorks")}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
          {isAuthenticated ? (
            <Link to="/dashboard" className={`${buttonPrimary} h-10`}>
              {t("landing.nav.dashboard")}
            </Link>
          ) : IS_FOR_PORTFOLIO ? (
            <DemoButton
              demo={demo}
              className={`${buttonPrimary} h-10`}
              label={t("landing.demo.cta")}
            />
          ) : (
            <>
              <Link
                to="/login"
                className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-indigo-600 sm:inline-block"
              >
                {t("landing.nav.logIn")}
              </Link>
              <Link to="/register" className={`${buttonPrimary} h-10`}>
                {t("landing.nav.getStarted")}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function FeatureCard({
  title,
  text,
  highlighted = false,
  children,
}: {
  title: string;
  text: string;
  highlighted?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col rounded-2xl border p-6 ${
        highlighted ? "border-indigo-200 bg-indigo-50" : "border-slate-200 bg-white"
      }`}
    >
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

const COPY = {
  hero: "Forms that listen, understand, and adapt.",
  heroX:
    "Build highly adaptive, conversational forms that react to respondents in real-time. Combine powerful conditional logic with a premium, tactile interface to maximize completion rates and capture higher quality data.",
  primary: "Start building",
  secondary: "Explore features",
  tag: "No credit card required · Self-organizing logic",
  h2: "More than forms. Build experiences that adapt.",
  h2t: "Traditional forms collect answers. Quorvia helps you create natural conversations that respond to your respondents in real-time.",
  value: [
    [
      "Fluid layout architecture",
      "The same rigid layouts limit engagement. Show, hide, and reorder questions dynamically based on answers, creating a tailored conversation.",
    ],
    [
      "Answers route instantly",
      "Instantly route respondents along dynamic pathways. Each user goes down a tailored sequence of questions based on their actions.",
    ],
    [
      "Deep response insight",
      "Unlock drop-off funnels, question-level timers, and behavioral metrics. See exactly where users leave and optimize your flow.",
    ],
  ],
  logicT: "Every answer can change what happens next.",
  logicX:
    "Build intelligent survey flows with flexible conditions and personalized respondent journeys, with clear paths from the first answer to the final outcome.",
  logicP: [
    "Conditional logic map: visualize dynamic branching paths with a clean, scalable diagram interface.",
    "Multi-language translations: translate forms into 10+ languages automatically, keeping variables synced.",
  ],
  buildT: "Everything you need to build powerful forms.",
  buildX:
    "Quorvia offers a robust visual composition workspace. Create beautiful forms using drag-and-drop structuring, flexible elements, and strict validation.",
  buildP: [
    "Visual layout blocks: mix multiple-choice, short-form, email, rating, and file-upload fields organically.",
    "Instant preview: test logical branching and validation states instantly inside your editor side-by-side.",
  ],
  flowT: "From idea to actionable insights.",
  flowX:
    "A streamlined, horizontal workflow engineered to take your queries from initial concept to deep response analysis.",
  steps: [
    [
      "Build",
      "Create beautiful forms using flexible blocks, multi-column grids, and our visual drag-and-drop builder.",
    ],
    [
      "Configure",
      "Set up conditional logic branches, custom response scoring, and hyper-personalized outcome journeys.",
    ],
    [
      "Collect",
      "Gather highly meaningful responses through beautiful, fast, and adaptive respondent experiences.",
    ],
    [
      "Analyze",
      "Discover hidden insights, evaluate complex ratings, and map precise drop-off funnels.",
    ],
  ],
  useT: "One platform. Many possibilities.",
  useX: "Quorvia adapts seamlessly to your operational workflows, delivering tailored logic for every scenario.",
  use: [
    [
      "Lead Qualification",
      "Qualify potential leads through adaptive, conversational questions and automatically flag high-value prospects.",
    ],
    [
      "Quizzes & Assessments",
      "Create highly interactive quizzes, set custom scoring systems, and personalized outcome evaluations instantly.",
    ],
    [
      "Customer Feedback",
      "Collect meaningful satisfaction scores, follow up on negative feedback instantly, and discover customer trends.",
    ],
    [
      "Recruitment Workflow",
      "Build clean evaluation structures, candidate intake logic, and multi-step pre-screening seamlessly.",
    ],
  ],
  intT: "Intelligent logic behind every response.",
  intX: "Quorvia processes responses dynamically as they are entered. Our conditional engine evaluates answers instantly against your custom parameters and routes respondents down the optimal pathway.",
  intP: [
    "No complex coding or rigid logic trees: simply map questions to outcomes and let the platform handle translation, validation, and branching rules behind the scenes.",
    "Auto-categorized · Instant routing",
  ],
  resT: "Turn answers into meaningful results.",
  resX: "Quorvia does not just collect responses. It evaluates them in real-time, delivering scored analytics and custom outcomes directly back to the respondent.",
  outT: "Personalized Outcomes",
  outX: "Deliver unique recommendations or custom end screens based on respondent segments. Show tailored products, custom guides, or specific booking links tailored to their exact answers.",
  ctlT: "Stay in control of every response.",
  ctlX: "Manage, filter, and restrict incoming submissions with precise control mechanisms that safeguard your dataset.",
  ctlP: [
    "Smart quotas: automatically close routes or forms when response targets are reached.",
    "Autosaved attempts: capture partial progress so users can resume where they left off seamlessly.",
    "Reliable validation: enforce strict data constraints at the question level instantly.",
  ],
  anT: "Understand every answer. Discover every path.",
  anX: "Unlock granular drop-off analysis, question-level timing, and journey insights to maximize completion rates.",
  langT: "One consistent experience in every language.",
  langX:
    "Quorvia automatically keeps translations in perfect sync. Switch languages seamlessly without breaking variables, logic, or custom validation rules.",
  langP: ["10+ supported languages", "Instant sync"],
  ctaT: "Ready to build smarter forms?",
  ctaX: "Start building adaptive forms today and create more meaningful, high-converting experiences for your respondents.",
  ctaB: "Get started for free",
  types: (n: number) => `Works with ${n} question types.`,
};

const COPY_UK: typeof COPY = {
  hero: "Форми, що слухають, розуміють і адаптуються.",
  heroX:
    "Створюйте адаптивні діалогові форми, які реагують на респондентів у реальному часі. Поєднайте потужну умовну логіку з виразним інтерфейсом, щоб підвищити завершення та зібрати якісніші дані.",
  primary: "Почати створення",
  secondary: "Дізнатися про можливості",
  tag: "Без кредитної картки · Самоорганізована логіка",
  h2: "Більше ніж форми. Створюйте досвід, що адаптується.",
  h2t: "Звичайні форми збирають відповіді. Quorvia допомагає вести природну розмову, яка реагує на респондента в реальному часі.",
  value: [
    [
      "Гнучка архітектура розкладки",
      "Жорсткі макети знижують залученість. Показуйте, ховайте й переставляйте питання залежно від відповідей.",
    ],
    [
      "Відповіді миттєво задають маршрут",
      "Кожен респондент іде власним шляхом питань залежно від своїх дій.",
    ],
    [
      "Глибока аналітика відповідей",
      "Воронки відсіву, час на кожне питання та поведінкові метрики. Бачте, де саме люди йдуть, і покращуйте потік.",
    ],
  ],
  logicT: "Кожна відповідь може змінити, що буде далі.",
  logicX:
    "Будуйте розумні опитування з гнучкими умовами та персональним шляхом респондента від першої відповіді до результату.",
  logicP: [
    "Карта умовної логіки: наочна схема розгалужень.",
    "Переклад на 10+ мов: автоматично, зі збереженням змінних.",
  ],
  buildT: "Усе, що потрібно для потужних форм.",
  buildX:
    "Візуальний редактор: перетягуйте блоки, комбінуйте елементи та задавайте сувору валідацію.",
  buildP: [
    "Візуальні блоки: вибір, коротка відповідь, email, шкала, файли.",
    "Миттєвий перегляд: перевіряйте логіку й валідацію поруч із редактором.",
  ],
  flowT: "Від ідеї до корисних висновків.",
  flowX: "Простий послідовний процес від першої ідеї до глибокого аналізу відповідей.",
  steps: [
    ["Створення", "Збирайте форми з гнучких блоків, колонок і візуального конструктора."],
    ["Налаштування", "Умовні розгалуження, підрахунок балів і персональні результати."],
    ["Збір", "Отримуйте змістовні відповіді завдяки швидкому адаптивному досвіду."],
    ["Аналіз", "Знаходьте приховані інсайти та точні місця відсіву."],
  ],
  useT: "Одна платформа. Багато сценаріїв.",
  useX: "Quorvia підлаштовується під ваші процеси та дає потрібну логіку для кожного випадку.",
  use: [
    [
      "Кваліфікація лідів",
      "Відсівайте потенційних клієнтів адаптивними питаннями та позначайте цінних.",
    ],
    ["Квізи й оцінювання", "Інтерактивні квізи з власними балами та персональними результатами."],
    ["Відгуки клієнтів", "Збирайте оцінки, одразу реагуйте на негатив і бачте тренди."],
    ["Рекрутинг", "Чіткі анкети кандидатів і багатокрокове попереднє відбирання."],
  ],
  intT: "Розумна логіка за кожною відповіддю.",
  intX: "Quorvia обробляє відповіді одразу. Рушій умов порівнює їх із вашими параметрами та веде респондента оптимальним шляхом.",
  intP: [
    "Без коду й складних дерев: зіставте питання з результатами, решту зробить платформа.",
    "Автокатегорії · Миттєва маршрутизація",
  ],
  resT: "Перетворюйте відповіді на результати.",
  resX: "Quorvia не просто збирає відповіді, а оцінює їх у реальному часі та повертає респондентові бали й персональні результати.",
  outT: "Персональні результати",
  outX: "Показуйте унікальні рекомендації чи кінцеві екрани залежно від сегмента: товари, гайди або посилання на запис.",
  ctlT: "Контроль над кожною відповіддю.",
  ctlX: "Керуйте, фільтруйте й обмежуйте вхідні відповіді точними механізмами захисту даних.",
  ctlP: [
    "Розумні квоти: автоматично закривайте маршрути чи форму при досягненні цілі.",
    "Автозбереження спроб: респондент продовжить з того місця, де зупинився.",
    "Надійна валідація: суворі обмеження даних на рівні питання.",
  ],
  anT: "Розумійте кожну відповідь. Бачте кожен шлях.",
  anX: "Детальний аналіз відсіву, час на питання та шляхи респондентів для вищого завершення.",
  langT: "Єдиний досвід будь-якою мовою.",
  langX:
    "Quorvia тримає переклади синхронізованими. Перемикайте мови без поломки змінних, логіки чи валідації.",
  langP: ["10+ підтримуваних мов", "Миттєва синхронізація"],
  ctaT: "Готові створювати розумніші форми?",
  ctaX: "Почніть будувати адаптивні форми вже сьогодні й створіть змістовніший досвід для респондентів.",
  ctaB: "Почати безкоштовно",
  types: (n: number) => `Працює з ${n} типами питань.`,
};

function Split({
  title,
  text,
  points,
  visual,
  flip = false,
}: {
  title: string;
  text: string;
  points: string[];
  visual: ReactNode;
  flip?: boolean;
}) {
  return (
    <Section tone={flip ? "tinted" : undefined}>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className={flip ? "lg:order-2" : ""}>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 text-slate-600">{text}</p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-2 text-sm text-slate-700">
                <span aria-hidden="true" className="text-emerald-700">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className={flip ? "lg:order-1" : ""}>{visual}</div>
      </div>
    </Section>
  );
}

export default function LandingPage() {
  const { t, i18n } = useTranslation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const startLink = isAuthenticated ? "/dashboard" : "/register";
  const demo = useStartDemo();
  // In the portfolio deployment the main buttons start a demo instead of linking to registration.
  const startsDemo = IS_FOR_PORTFOLIO && !isAuthenticated;

  const C = i18n.language?.startsWith("uk") ? COPY_UK : COPY;

  return (
    <div className="landing min-h-screen bg-slate-50 text-slate-900">
      <Header demo={demo} />

      <main>
        {/* Hero */}
        <section className="border-b border-slate-200 py-16 sm:py-24">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                {C.hero.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="hand-underline">{C.hero.split(" ").at(-1)}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-slate-600">{C.heroX}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {startsDemo ? (
                  <DemoButton
                    demo={demo}
                    className={buttonPrimary}
                    label={t("landing.demo.cta")}
                    withArrow
                  />
                ) : (
                  <Link to={startLink} className={buttonPrimary}>
                    {C.primary}
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
                <a href="#features" className={buttonSecondary}>
                  {C.secondary}
                </a>
              </div>
              {startsDemo && <DemoStatus demo={demo} />}
              <p className="mt-6 text-sm font-medium text-slate-500">
                {startsDemo ? t("landing.demo.note") : C.tag}
              </p>
            </div>
            <HeroVisual />
          </div>
        </section>

        <Section id="features">
          <SectionHeading title={C.h2} text={C.h2t} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {C.value.map((x) => (
              <FeatureCard key={x[0]} title={x[0]} text={x[1]} />
            ))}
          </div>
        </Section>
        <Split title={C.logicT} text={C.logicX} points={C.logicP} visual={<LogicVisual />} flip />
        <Split
          title={C.buildT}
          text={C.buildX}
          points={[...C.buildP, C.types(QUESTION_TYPE_COUNT)]}
          visual={<BuilderVisual />}
        />
        <Section id="how-it-works" tone="tinted">
          <SectionHeading title={C.flowT} text={C.flowX} />
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {C.steps.map((x, i) => (
              <li key={x[0]}>
                <span className="font-mono text-xs text-indigo-600">0{i + 1}</span>
                <h3 className="mt-2 font-bold">{x[0]}</h3>
                <p className="mt-2 text-sm text-slate-600">{x[1]}</p>
              </li>
            ))}
          </ol>
        </Section>
        <Section id="use-cases">
          <SectionHeading title={C.useT} text={C.useX} />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {C.use.map((x) => (
              <FeatureCard key={x[0]} title={x[0]} text={x[1]} />
            ))}
          </div>
        </Section>
        <Split title={C.intT} text={C.intX} points={C.intP} visual={<RouteVisual />} flip />
        <Section tone="tinted">
          <SectionHeading title={C.resT} text={C.resX} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <ScoringVisual />
            <OutcomeVisual />
          </div>
        </Section>
        <Split title={C.ctlT} text={C.ctlX} points={C.ctlP} visual={<ControlVisual />} />
        <Section tone="tinted">
          <SectionHeading title={C.anT} text={C.anX} />
          <div className="mt-10">
            <AnalyticsVisual />
          </div>
        </Section>
        <Split title={C.langT} text={C.langX} points={C.langP} visual={<LanguagesVisual />} flip />

        {/* Final call to action */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-indigo-600 px-6 py-14 text-center text-on-solid sm:px-12">
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{C.ctaT}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-on-solid/90">{C.ctaX}</p>
            {startsDemo ? (
              <DemoButton
                demo={demo}
                className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-semibold text-indigo-700 shadow-sm transition-colors hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
                label={t("landing.demo.cta")}
                withArrow
              />
            ) : (
              <Link
                to={startLink}
                className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-semibold text-indigo-700 shadow-sm transition-colors hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
              >
                {C.ctaB}
                <span aria-hidden="true">→</span>
              </Link>
            )}
            {startsDemo && <DemoStatus demo={demo} light />}
            <p className="mt-6 text-sm text-on-solid/80">{t("landing.cta.note")}</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-slate-500">{t("landing.footer.tagline")}</p>
          </div>
          <nav aria-label={t("landing.footer.product")}>
            <h2 className="text-sm font-bold text-slate-900">{t("landing.footer.product")}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>{t("landing.footer.formBuilder")}</li>
              <li>{t("landing.footer.conditionalLogic")}</li>
              <li>{t("landing.footer.scoringResults")}</li>
              <li>{t("landing.footer.analytics")}</li>
              <li>{t("landing.footer.multilingual")}</li>
            </ul>
          </nav>
          <nav aria-label={t("landing.footer.explore")}>
            <h2 className="text-sm font-bold text-slate-900">{t("landing.footer.explore")}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>
                <a href="#use-cases" className="hover:text-slate-900">
                  {t("landing.footer.useCases")}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-slate-900">
                  {t("landing.footer.howItWorks")}
                </a>
              </li>
            </ul>
          </nav>
          <nav aria-label={t("landing.footer.account")}>
            <h2 className="text-sm font-bold text-slate-900">{t("landing.footer.account")}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              {isAuthenticated ? (
                <li>
                  <Link to="/dashboard" className="hover:text-slate-900">
                    {t("landing.nav.dashboard")}
                  </Link>
                </li>
              ) : IS_FOR_PORTFOLIO ? (
                <li>
                  <DemoButton
                    demo={demo}
                    className="hover:text-slate-900"
                    label={t("landing.demo.cta")}
                  />
                </li>
              ) : (
                <>
                  <li>
                    <Link to="/login" className="hover:text-slate-900">
                      {t("landing.footer.logIn")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className="hover:text-slate-900">
                      {t("landing.footer.getStarted")}
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>
        <div className="border-t border-slate-200">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:justify-between sm:px-6">
            <p>{t("landing.footer.rights", { year: new Date().getFullYear() })}</p>
            <p>{t("landing.footer.slogan")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
