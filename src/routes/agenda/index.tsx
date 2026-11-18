import agendaHero from "@/assets/agenda/hero-agenda.png";

import { createFileRoute } from "@tanstack/react-router";

import { ChevronLeft, ChevronRight, Clock3, MapPin } from "lucide-react";

import { useMemo, useState } from "react";

import { DiamondsCluster, Triangle } from "@/components/Shapes";

import { Button } from "@/components/ui/button";

import { CompactFinalCTA } from "@/components/CompactFinalCTA";

import { PageHero } from "@/components/PageHero";

import { AgendaEventPopover } from "@/components/AgendaEventPopover";

import {
  agendaCategories,
  agendaCategoryStyles,
  type AgendaCategory,
  type AgendaEvent,
} from "@/data/agenda";

import { getAgendaEvents } from "@/lib/agendaSanity";

// ------------------------------------
// ROTA
// ------------------------------------

export const Route = createFileRoute("/agenda/")({
  loader: async () => {
    const eventos = await getAgendaEvents();

    return { eventos };
  },

  head: () => ({
    meta: [
      {
        title: "Agenda",
      },
      {
        name: "description",
        content:
          "Acompanhe cursos, oficinas, sessões, apresentações, encontros e outras atividades do Ecossistema Maggu.",
      },
      {
        property: "og:title",
        content: "Agenda",
      },
      {
        property: "og:description",
        content: "Acompanhe a programação cultural, formativa e comunitária da Associação Maggu.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: "/agenda",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "/agenda",
      },
    ],
  }),

  validateSearch: (search: Record<string, unknown>): { categoria?: string } =>
    typeof search.categoria === "string" ? { categoria: search.categoria } : {},

  component: Agenda,
});

// ------------------------------------
// TIPOS
// ------------------------------------

type CalendarView = "semana" | "mes" | "proximos";

const views: {
  value: CalendarView;
  label: string;
}[] = [
  {
    value: "semana",
    label: "Semana",
  },
  {
    value: "mes",
    label: "Mês",
  },
  {
    value: "proximos",
    label: "Próximos eventos",
  },
];

const weekdays = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

// ------------------------------------
// FUNÇÕES DE DATA
// ------------------------------------

function atStartOfDay(date: Date) {
  const value = new Date(date);

  value.setHours(0, 0, 0, 0);

  return value;
}

function addDays(date: Date, amount: number) {
  const value = new Date(date);

  value.setDate(value.getDate() + amount);

  return value;
}

function startOfWeek(date: Date) {
  return addDays(atStartOfDay(date), -date.getDay());
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function sameDay(first: Date, second: Date) {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

function dateKey(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

// Converte a data YYYY-MM-DD do Sanity
// para uma data local sem deslocamento de fuso.

function parseEventDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function sortByDate(eventos: AgendaEvent[]) {
  return [...eventos].sort((a, b) => {
    const dateComparison = a.date.localeCompare(b.date);

    if (dateComparison !== 0) {
      return dateComparison;
    }

    return (a.time ?? "").localeCompare(b.time ?? "");
  });
}

// ------------------------------------
// CARD DO EVENTO NO CALENDÁRIO
// ------------------------------------

function CalendarEvent({ event }: { event: AgendaEvent }) {
  const style = agendaCategoryStyles[event.category] ?? agendaCategoryStyles.Teatro;

  return (
    <AgendaEventPopover event={event}>
      <Button
        type="button"
        variant="ghost"
        aria-label={`Ver detalhes de ${event.title}`}
        className={`group relative h-auto min-w-0 w-full whitespace-normal rounded-lg border border-brand-petrol/8 ${style.surface} p-2 text-left shadow-none transition hover:border-brand-petrol/18 hover:bg-background/80 hover:text-brand-ink hover:shadow-sm`}
      >
        <span
          className={`absolute inset-y-2 left-0 w-0.5 rounded-full bg-current ${style.accentText}`}
          aria-hidden="true"
        />

        <span className="block min-w-0 pl-1">
          <span
            className={`block truncate text-[8px] font-bold uppercase tracking-[0.06em] ${style.text}`}
          >
            {event.category}
          </span>

          <span className="mt-1 block line-clamp-2 text-[11px] font-semibold leading-[1.25] text-brand-ink transition-colors group-hover:text-brand-red">
            {event.title}
          </span>

          {event.time && (
            <span className="mt-1.5 flex min-w-0 items-center gap-1 text-[9px] font-medium text-brand-gray">
              <Clock3 aria-hidden="true" className="size-2.5" />

              <span className="truncate">{event.time}</span>
            </span>
          )}

          {event.location && (
            <span className="mt-1 flex min-w-0 items-center gap-1 text-[9px] text-brand-gray md:hidden xl:flex">
              <MapPin aria-hidden="true" className="size-2.5" />

              <span className="truncate">{event.location}</span>
            </span>
          )}
        </span>
      </Button>
    </AgendaEventPopover>
  );
}

// ------------------------------------
// PÁGINA PRINCIPAL
// ------------------------------------

function Agenda() {
  const { categoria } = Route.useSearch();

  // Eventos carregados do Sanity
  const { eventos } = Route.useLoaderData();

  // Adaptação para o formato já usado pelos
  // componentes existentes da Agenda.
  const agendaEvents = useMemo<AgendaEvent[]>(
    () =>
      eventos.map(
        (event) =>
          ({
            ...event,
            category: event.category as AgendaCategory,
            status: undefined,
          }) as AgendaEvent,
      ),
    [eventos],
  );

  const [category, setCategory] = useState<"Todos" | AgendaCategory>(() =>
    categoria && (agendaCategories as readonly string[]).includes(categoria)
      ? (categoria as AgendaCategory)
      : "Todos",
  );

  const [view, setView] = useState<CalendarView>("semana");

  const [cursor, setCursor] = useState(() => atStartOfDay(new Date()));

  // ------------------------------------
  // FILTRO DE CATEGORIAS
  // ------------------------------------

  const filteredEvents = useMemo(
    () =>
      sortByDate(agendaEvents).filter(
        (event) => category === "Todos" || event.category === category,
      ),
    [agendaEvents, category],
  );

  // ------------------------------------
  // DIAS DO CALENDÁRIO
  // ------------------------------------

  const calendarDays = useMemo(() => {
    if (view === "mes") {
      const first = startOfWeek(startOfMonth(cursor));

      const last = addDays(startOfWeek(endOfMonth(cursor)), 6);

      const days: Date[] = [];

      for (let day = first; day <= last; day = addDays(day, 1)) {
        days.push(day);
      }

      return days;
    }

    if (view === "proximos") {
      const firstUpcoming = filteredEvents.find(
        (event) => parseEventDate(event.date) >= atStartOfDay(cursor),
      );

      const first = startOfWeek(firstUpcoming ? parseEventDate(firstUpcoming.date) : cursor);

      return Array.from({ length: 7 }, (_, index) => addDays(first, index));
    }

    const first = startOfWeek(cursor);

    return Array.from({ length: 7 }, (_, index) => addDays(first, index));
  }, [cursor, filteredEvents, view]);

  // ------------------------------------
  // AGRUPAR EVENTOS POR DIA
  // ------------------------------------

  const eventsByDay = useMemo(() => {
    const grouped = new Map<string, AgendaEvent[]>();

    filteredEvents.forEach((event) => {
      const list = grouped.get(event.date) ?? [];

      list.push(event);

      grouped.set(event.date, list);
    });

    return grouped;
  }, [filteredEvents]);

  // ------------------------------------
  // EVENTOS VISÍVEIS
  // ------------------------------------

  const visibleEvents = calendarDays.reduce(
    (total, day) => total + (eventsByDay.get(dateKey(day))?.length ?? 0),
    0,
  );

  // ------------------------------------
  // TÍTULO DO CALENDÁRIO
  // ------------------------------------

  const firstDay = calendarDays[0];

  const lastDay = calendarDays[calendarDays.length - 1];

  const title =
    view === "mes"
      ? cursor.toLocaleDateString("pt-BR", {
          month: "long",
          year: "numeric",
        })
      : firstDay.getMonth() === lastDay.getMonth()
        ? firstDay.toLocaleDateString("pt-BR", {
            month: "long",
            year: "numeric",
          })
        : `${firstDay.toLocaleDateString("pt-BR", {
            month: "short",
          })} — ${lastDay.toLocaleDateString("pt-BR", {
            month: "short",
            year: "numeric",
          })}`;

  // ------------------------------------
  // NAVEGAÇÃO ENTRE PERÍODOS
  // ------------------------------------

  const movePeriod = (direction: -1 | 1) => {
    if (view === "mes") {
      setCursor((current) => new Date(current.getFullYear(), current.getMonth() + direction, 1));

      return;
    }

    setCursor((current) => addDays(current, direction * 7));
  };

  return (
    <>
      {/* HERO */}

      <PageHero
        title="Agenda"
        eyebrow="Programação"
        subtitle="Acompanhe cursos, oficinas, sessões, apresentações, encontros e outras atividades do Ecossistema Maggu."
        image={agendaHero}
        accent="gold"
        brush="#ED1C24"
        compact
        decoration="triangle"
      />

      {/* PROGRAMAÇÃO */}

      <main
        id="programacao"
        className="relative overflow-hidden bg-brand-soft/20 pb-12 pt-10 md:pb-16 md:pt-12"
      >
        <Triangle
          color="#FFB400"
          size={38}
          className="pointer-events-none absolute left-[7%] top-16 hidden opacity-35 md:block"
          rotate={18}
        />

        <DiamondsCluster
          color="#08B9E6"
          size={42}
          className="pointer-events-none absolute right-[7%] top-24 hidden opacity-25 md:block"
        />

        <div className="container-x relative">
          {/* INTRODUÇÃO */}

          <header className="mx-auto max-w-[680px] text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
              Agenda Maggu
            </p>

            <h2
              className="mt-3 text-brand-ink"
              style={{
                fontSize: "clamp(1.75rem, 2.7vw, 2.75rem)",
                lineHeight: 1.15,
                fontWeight: 700,
              }}
            >
              Acompanhe a programação
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-gray">
              Veja as atividades da Associação Maggu por categoria e período, de forma simples,
              visual e organizada.
            </p>

            <p className="mx-auto mt-1.5 max-w-xl text-sm text-brand-gray">
              A agenda reúne ações culturais, formativas e comunitárias do Ecossistema Maggu.
            </p>
          </header>

          {/* FILTROS */}

          <div className="mx-auto mt-5 max-w-6xl rounded-2xl border border-brand-petrol/8 bg-background/75 px-4 py-4 shadow-sm backdrop-blur-md md:px-5">
            <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(330px,.48fr)] lg:items-center lg:gap-8">
              {/* CATEGORIA */}

              <fieldset className="min-w-0">
                <legend className="mb-2 text-[11px] font-semibold text-brand-gray">
                  Categoria
                </legend>

                <div className="flex max-w-full flex-wrap gap-1.5">
                  {(["Todos", ...agendaCategories] as const).map((item) => (
                    <Button
                      key={item}
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setCategory(item)}
                      aria-pressed={category === item}
                      className={`h-8 shrink-0 rounded-full border px-3.5 text-xs font-medium shadow-none transition-colors ${
                        category === item
                          ? "border-brand-red bg-brand-red text-primary-foreground hover:bg-brand-red/90 hover:text-primary-foreground"
                          : "border-brand-petrol/10 bg-brand-soft/35 text-brand-petrol hover:border-brand-petrol/20 hover:bg-brand-soft/80 hover:text-brand-petrol"
                      }`}
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </fieldset>

              {/* PERÍODO */}

              <fieldset className="min-w-0">
                <legend className="mb-2 text-[11px] font-semibold text-brand-gray">Período</legend>

                <div className="grid grid-cols-3 gap-1 rounded-xl bg-brand-soft/60 p-1">
                  {views.map((item) => (
                    <Button
                      key={item.value}
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setView(item.value)}
                      aria-pressed={view === item.value}
                      className={`h-8 min-w-0 rounded-lg border px-2 text-[11px] font-medium shadow-none sm:text-xs ${
                        view === item.value
                          ? "border-brand-petrol bg-brand-petrol text-primary-foreground hover:bg-brand-petrol/90 hover:text-primary-foreground"
                          : "border-transparent bg-transparent text-brand-petrol hover:bg-background/80 hover:text-brand-petrol"
                      }`}
                    >
                      {item.label}
                    </Button>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>

          {/* CALENDÁRIO */}

          <section
            aria-labelledby="calendar-title"
            className="mx-auto mt-5 max-w-7xl overflow-hidden rounded-xl border border-brand-petrol/10 bg-background shadow-sm"
          >
            {/* CABEÇALHO */}

            <div className="grid grid-cols-1 items-center gap-3 border-b border-brand-petrol/8 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] md:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-red">
                  {view === "mes"
                    ? "Calendário mensal"
                    : view === "proximos"
                      ? "Próximos eventos"
                      : "Calendário semanal"}
                </p>

                <h2
                  id="calendar-title"
                  className="mt-1 capitalize text-brand-ink"
                  style={{
                    fontSize: "clamp(1.35rem, 2vw, 1.8rem)",
                    fontWeight: 700,
                  }}
                >
                  {title}
                </h2>
              </div>

              {/* NAVEGAÇÃO */}

              <div className="flex w-fit shrink-0 items-center gap-1 rounded-full border border-brand-petrol/8 bg-brand-soft/45 p-1">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Período anterior"
                  onClick={() => movePeriod(-1)}
                  className="size-8 rounded-full border-transparent bg-background/75 shadow-none hover:bg-background"
                >
                  <ChevronLeft aria-hidden="true" />
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCursor(atStartOfDay(new Date()))}
                  className="h-8 rounded-full border-transparent bg-background/75 px-3.5 text-xs text-brand-petrol shadow-none hover:bg-background"
                >
                  Hoje
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Próximo período"
                  onClick={() => movePeriod(1)}
                  className="size-8 rounded-full border-transparent bg-background/75 shadow-none hover:bg-background"
                >
                  <ChevronRight aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* DIAS DA SEMANA */}

            <div className="hidden grid-cols-7 border-b border-brand-petrol/8 bg-brand-soft/25 md:grid">
              {weekdays.map((day) => (
                <div
                  key={day}
                  className="min-w-0 border-r border-brand-petrol/8 px-1.5 py-2.5 text-center text-[9px] font-semibold uppercase tracking-[0.08em] text-brand-gray last:border-r-0"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* DIAS E EVENTOS */}

            <div className="grid md:grid-cols-7">
              {calendarDays.map((day) => {
                const dayEvents = eventsByDay.get(dateKey(day)) ?? [];

                const isToday = sameDay(day, new Date());

                const outsideMonth = view === "mes" && day.getMonth() !== cursor.getMonth();

                return (
                  <article
                    key={dateKey(day)}
                    className={`min-w-0 border-b border-brand-petrol/8 p-3 transition-colors last:border-b-0 md:min-h-44 md:border-b-0 md:border-r md:p-2 md:last:border-r-0 ${
                      outsideMonth ? "bg-brand-soft/20" : "bg-background hover:bg-brand-soft/10"
                    }`}
                  >
                    {/* DATA */}

                    <div className="mb-2.5 flex items-center justify-between md:justify-end">
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-gray md:hidden">
                        {weekdays[day.getDay()]}
                      </p>

                      <time
                        dateTime={dateKey(day)}
                        className={`flex size-8 items-center justify-center rounded-full text-sm font-bold ${
                          isToday
                            ? "bg-brand-red text-primary-foreground"
                            : outsideMonth
                              ? "text-brand-gray/50"
                              : "text-brand-petrol"
                        }`}
                      >
                        {day.getDate()}
                      </time>
                    </div>

                    {/* EVENTOS */}

                    <div className="grid min-w-0 gap-1.5">
                      {dayEvents.map((event) => (
                        <CalendarEvent key={event.slug} event={event} />
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* SEM EVENTOS */}

            {visibleEvents === 0 && (
              <div className="flex flex-col items-center border-t border-brand-petrol/10 bg-brand-soft/35 px-6 py-9 text-center">
                <span className="mb-4 h-1.5 w-14 rounded-full bg-brand-gold" aria-hidden="true" />

                <h3 className="text-lg text-brand-ink">Nenhuma atividade neste período</h3>

                <p className="mt-2 max-w-lg text-sm leading-relaxed text-brand-gray">
                  A programação será atualizada conforme novas atividades forem confirmadas. Navegue
                  pelos períodos ou escolha outra categoria.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* CTA FINAL */}

      <CompactFinalCTA
        newTab
        title="Quer acompanhar mais de perto as atividades da Maggu?"
        text="Conheça os projetos, acompanhe a programação e descubra novas experiências, encontros e ações culturais."
        primary={{
          label: "Conheça os Projetos",
          to: "/projetos",
        }}
        secondary={{
          label: "Entre em Contato",
          to: "/contato",
        }}
        variant="agenda"
      />
    </>
  );
}
