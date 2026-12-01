// ============================================================================
// Escala Fácil Pro — Complete Schedule Calculation Engine (src/lib/schedule.js)
// Replicates 100% of the Base44 server-side buildCalendar logic + extensions
// for employee workday & daily service order tracking.
// ============================================================================

export const STATUS_META = {
  trabalha:        { label: "Trabalha",           short: "Trabalha",     colorKey: "trabalha" },
  folga:           { label: "Folga",              short: "Folga",        colorKey: "folga" },
  plantao_domingo: { label: "Plantão de domingo", short: "Plantão dom.", colorKey: "plantao_domingo" },
  plantao_feriado: { label: "Plantão de feriado", short: "Plantão fer.", colorKey: "plantao_feriado" },
  troca:           { label: "Troca de plantão",   short: "Troca",        colorKey: "troca" },
  feriado:         { label: "Feriado",            short: "Feriado",      colorKey: "feriado" },
  alteracao:       { label: "Alteração",          short: "Alteração",    colorKey: "alteracao" },
  ferias:          { label: "Férias",             short: "Férias",       colorKey: "ferias" },
  ausencia:        { label: "Ausência",           short: "Ausência",     colorKey: "ferias" },
};

export const COLOR_SETTINGS = [
  { key: "trabalha",        setting: "color_trabalha",        label: "Trabalha" },
  { key: "folga",           setting: "color_folga",           label: "Folga" },
  { key: "plantao_domingo", setting: "color_plantao_domingo", label: "Plantão de domingo" },
  { key: "plantao_feriado", setting: "color_plantao_feriado", label: "Plantão de feriado" },
  { key: "troca",           setting: "color_troca",           label: "Troca de plantão" },
  { key: "feriado",         setting: "color_feriado",         label: "Feriado" },
  { key: "alteracao",       setting: "color_alteracao",       label: "Alteração" },
  { key: "ferias",          setting: "color_ferias",          label: "Férias / Ausência" },
];

export const CODE_DEFAULT_COLORS = {
  trabalha: "#10B981",
  folga: "#EF4444",
  plantao_domingo: "#F97316",
  plantao_feriado: "#8B5CF6",
  troca: "#DB2777",
  feriado: "#A7F3D0",
  alteracao: "#3B82F6",
  ferias: "#60A5FA",
};

// Active colors configured on the live https://remarkable-escala-facil-flow.base44.app instance
export const LIVE_COLORS = {
  trabalha: "#10B981",
  folga: "#EF4444",
  plantao_domingo: "#F97316",
  plantao_feriado: "#8B5CF6",
  troca: "#3b82f6",
  feriado: "#bababa",
  alteracao: "#3B82F6",
  ferias: "#efff14",
};

export const DEFAULT_SETTINGS = {
  schedule_anchor: "2026-11-02",
  anchor_group: "A", // In week of 2026-11-02, Group A works Mon-Fri and Group B works Tue-Sat
  rotation_start: "2026-11-01",
  mateus_name: "Mateus",
  mateus_folga_dates: ["2026-11-01", "2026-12-20"],
  color_trabalha: LIVE_COLORS.trabalha,
  color_folga: LIVE_COLORS.folga,
  color_plantao_domingo: LIVE_COLORS.plantao_domingo,
  color_plantao_feriado: LIVE_COLORS.plantao_feriado,
  color_troca: LIVE_COLORS.troca,
  color_feriado: LIVE_COLORS.feriado,
  color_alteracao: LIVE_COLORS.alteracao,
  color_ferias: LIVE_COLORS.ferias,
  rate_dia_normal: 0,
  rate_plantao_domingo: 150,
  rate_plantao_feriado: 180,
  rate_dia_adicional: 150,
  rate_servico_bonus: 0,
};

export const HOLIDAY_LABELS = {
  nacional: "Feriado nacional",
  estadual: "Feriado estadual",
  municipal: "Feriado municipal",
  facultativo: "Ponto facultativo",
};

export const INITIAL_TEAMS = [
  { id: "6ae3ae28910b0403b224d7a4", name: "Lucas / Felipe",   kind: "campo",       group: "A", order: 1, active: true, members: ["Lucas", "Felipe"] },
  { id: "6ae3ae28910b0403b224d7a5", name: "Facão / Alison",   kind: "campo",       group: "A", order: 2, active: true, members: ["Facão", "Alison"] },
  { id: "6ae3ae28910b0403b224d7a6", name: "Tilú / Fernando",  kind: "campo",       group: "A", order: 3, active: true, members: ["Tilú", "Fernando"] },
  { id: "6ae3ae28910b0403b224d7a7", name: "Welliton / Igor",  kind: "campo",       group: "B", order: 4, active: true, members: ["Welliton", "Igor"] },
  { id: "6ae3ae28910b0403b224d7a8", name: "Guto / Sasa",      kind: "campo",       group: "B", order: 5, active: true, members: ["Guto", "Sasa"] },
  { id: "6ae3ae28910b0403b224d7a9", name: "Bigode / Eduardo", kind: "campo",       group: "B", order: 6, active: true, members: ["Bigode", "Eduardo"] },
  { id: "6ae3ae28910b0403b224d7aa", name: "Alex",             kind: "atendimento", group: "A", order: 1, active: true, members: ["Alex"] },
  { id: "6ae3ae28910b0403b224d7ab", name: "João",             kind: "atendimento", group: "A", order: 2, active: true, members: ["João"] },
  { id: "6ae3ae28910b0403b224d7ac", name: "Leandro",          kind: "atendimento", group: "B", order: 3, active: true, members: ["Leandro"] },
  { id: "6ae3ae28910b0403b224d7ad", name: "Victor",           kind: "atendimento", group: "B", order: 4, active: true, members: ["Victor"] },
];

export const INITIAL_HOLIDAYS = [
  ...generateBrazilianHolidaysForYear(2026),
  ...generateBrazilianHolidaysForYear(2027),
  ...generateBrazilianHolidaysForYear(2028),
];

export const INITIAL_OVERRIDES = [
  {
    id: "ovr-nov-20-facao",
    date: "2026-11-20",
    team_id: "6ae3ae28910b0403b224d7a5",
    status: "troca",
    custom_name: "Lucas / Alison",
    member: "Facão",
    member_out: "Facão",
    member_in: "Lucas",
    note: "Facão trocou com o Lucas",
  },
  {
    id: "ovr-nov-22-facao",
    date: "2026-11-22",
    team_id: "6ae3ae28910b0403b224d7a5",
    status: "troca",
    custom_name: "Lucas / Alison",
    member: "Facão",
    member_out: "Facão",
    member_in: "Lucas",
    note: "Facão trocou com o Lucas",
  },
  {
    id: "ovr-nov-21-welliton-tilu",
    date: "2026-11-21",
    team_id: "6ae3ae28910b0403b224d7a7",
    member: "Welliton",
    member_in: "Tilú",
    status: "ferias",
    custom_name: "Igor / Tilú",
    note: "Tilú veio trabalhar a pedido do Guto (seria sua folga) para fazer dupla com o Igor",
  },
];

export const INITIAL_ABSENCES = [
  {
    id: "abs-nov-01-welliton",
    team_id: "6ae3ae28910b0403b224d7a7",
    member: null,
    substitute_member: null,
    kind: "ausencia",
    start_date: "2026-11-01",
    end_date: "2026-11-01",
    note: "Ausência no plantão de domingo",
  },
  {
    id: "abs-nov-17-21-welliton",
    team_id: "6ae3ae28910b0403b224d7a7",
    member: "Welliton",
    substitute_member: null,
    kind: "ferias",
    start_date: "2026-11-17",
    end_date: "2026-11-21",
    note: "Férias do Welliton (Igor permaneceu trabalhando normal)",
  },
];

export const INITIAL_DUTY_OVERRIDES = [];

export const INITIAL_SERVICES = [
  {
    id: "srv-1",
    date: "2026-11-02",
    team_id: "6ae3ae28910b0403b224d7a4",
    employees: ["Lucas", "Felipe"],
    category: "Plantão Feriado",
    client: "Atendimento Emergencial / Rede",
    protocol: "OS-2026-1102",
    status: "concluido",
    notes: "Plantão de Finados concluído sem pendências",
  },
  {
    id: "srv-2",
    date: "2026-11-08",
    team_id: "6ae3ae28910b0403b224d7a4",
    employees: ["Lucas", "Felipe"],
    category: "Plantão Domingo",
    client: "Suporte Campo Regional",
    protocol: "OS-2026-1108",
    status: "concluido",
    notes: "3 chamados de reparo externo atendidos",
  },
  {
    id: "srv-3",
    date: "2026-11-15",
    team_id: "6ae3ae28910b0403b224d7a8",
    employees: ["Guto", "Sasa"],
    category: "Plantão Domingo",
    client: "Manutenção Preventiva & Chamados",
    protocol: "OS-2026-1115",
    status: "concluido",
    notes: "Plantão de domingo equipe Guto / Sasa",
  },
  {
    id: "srv-4",
    date: "2026-11-20",
    team_id: "6ae3ae28910b0403b224d7a4",
    employees: ["Lucas", "Alison"],
    category: "Troca de Plantão",
    client: "Plantão Consciência Negra",
    protocol: "OS-2026-1120",
    status: "concluido",
    notes: "Cobertura por troca de plantão (Lucas / Alison)",
  },
];

// ============================================================================
// Date Helpers (UTC-safe noon anchor)
// ============================================================================

export function parseIsoDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
}

export function toIsoDate(date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(iso, count) {
  const d = parseIsoDate(iso);
  d.setUTCDate(d.getUTCDate() + count);
  return toIsoDate(d);
}

export function getWeekday(iso) {
  return parseIsoDate(iso).getUTCDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
}

export function getMondayOfWeek(iso) {
  const w = getWeekday(iso);
  const diff = w === 0 ? -6 : 1 - w;
  return addDays(iso, diff);
}

export function diffDays(isoA, isoB) {
  const a = parseIsoDate(isoA).getTime();
  const b = parseIsoDate(isoB).getTime();
  return Math.round((b - a) / 86400000);
}

export function getMonthRange(monthKey) {
  const [y, m] = monthKey.split("-").map(Number);
  const firstDay = toIsoDate(new Date(Date.UTC(y, m - 1, 1, 12, 0, 0)));
  const lastDay = toIsoDate(new Date(Date.UTC(y, m, 0, 12, 0, 0)));
  const gridStart = getMondayOfWeek(firstDay);
  const lastWeekday = getWeekday(lastDay);
  const gridEnd = lastWeekday === 0 ? lastDay : addDays(lastDay, 7 - lastWeekday);
  return { firstDay, lastDay, gridStart, gridEnd };
}

export function listDaysInRange(startIso, endIso) {
  const days = [];
  let cur = startIso;
  while (cur <= endIso) {
    days.push(cur);
    cur = addDays(cur, 1);
  }
  return days;
}

export function formatMonthTitle(monthKey) {
  const [y, m] = monthKey.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, 1, 12, 0, 0));
  const raw = date.toLocaleDateString("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" });
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

export function formatShortDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export function formatDayMonth(iso) {
  if (!iso) return "";
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
}

export function getContrastColor(hex) {
  if (!hex || typeof hex !== "string") return "#FFFFFF";
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#FFFFFF";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? "#111827" : "#FFFFFF";
}

export function getColorsFromSettings(settings) {
  return {
    trabalha: settings?.color_trabalha || LIVE_COLORS.trabalha,
    folga: settings?.color_folga || LIVE_COLORS.folga,
    plantao_domingo: settings?.color_plantao_domingo || LIVE_COLORS.plantao_domingo,
    plantao_feriado: settings?.color_plantao_feriado || LIVE_COLORS.plantao_feriado,
    troca: settings?.color_troca || LIVE_COLORS.troca,
    feriado: settings?.color_feriado || LIVE_COLORS.feriado,
    alteracao: settings?.color_alteracao || LIVE_COLORS.alteracao,
    ferias: settings?.color_ferias || LIVE_COLORS.ferias,
  };
}

// ============================================================================
// Dominant Day Status (Matches Lf in Base44 bundle)
// ============================================================================
export function getDominantDayStatus(dayInfo, visibleTeams) {
  if (!dayInfo) return "folga";
  const entries = visibleTeams
    .map((t) => dayInfo.teams?.[t.id])
    .filter(Boolean);

  if (entries.some((e) => e.status === "troca")) return "troca";
  if (
    dayInfo.weekday === 0 &&
    (dayInfo.campo_team_id || dayInfo.atendimento_team_id)
  ) {
    return "plantao_domingo";
  }
  if (
    dayInfo.holiday &&
    dayInfo.holiday.type !== "facultativo" &&
    dayInfo.campo_team_id
  ) {
    return "plantao_feriado";
  }

  // When viewing multiple teams (e.g. "Todas as equipes") on a normal weekday (Monday–Saturday),
  // if ANY visible team or individual team member is working ("trabalha" or "alteracao"),
  // the calendar day cell is a Working Day ("trabalha" - green), never "folga" (red)!
  const anyTeamOrMemberWorking = entries.some((e) => {
    if (e.status === "trabalha" || e.status === "alteracao") return true;
    const mStats = Object.values(e.member_statuses || {});
    return mStats.some((ms) => ms === "trabalha" || ms === "alteracao");
  });

  if (anyTeamOrMemberWorking && visibleTeams.length > 1) {
    return "trabalha";
  }

  const counts = {};
  for (const e of entries) {
    counts[e.status] = (counts[e.status] || 0) + 1;
  }

  const priority = [
    "troca",
    "plantao_feriado",
    "plantao_domingo",
    "alteracao",
    "feriado",
    "ferias",
    "ausencia",
    "trabalha",
    "folga",
  ];

  let best = "folga";
  let bestCount = -1;
  for (const status of priority) {
    const c = counts[status] || 0;
    if (c > bestCount) {
      bestCount = c;
      best = status;
    }
  }
  return bestCount > 0 ? best : "folga";
}

// ============================================================================
// Core Schedule Calculation (buildCalendar)
// ============================================================================
export function buildCalendar({
  startIso,
  endIso,
  settings = DEFAULT_SETTINGS,
  teams = INITIAL_TEAMS,
  holidays = INITIAL_HOLIDAYS,
  overrides = INITIAL_OVERRIDES,
  absences = INITIAL_ABSENCES,
  weekOverrides = [],
  dutyOverrides = INITIAL_DUTY_OVERRIDES,
}) {
  const activeTeams = [...teams]
    .filter((t) => t.active !== false)
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));

  const campoTeams = activeTeams.filter((t) => t.kind === "campo");
  const atendimentoTeams = activeTeams.filter((t) => t.kind === "atendimento");

  const anchorMonday = getMondayOfWeek(settings.schedule_anchor || "2026-01-05");
  const anchorGroup = settings.anchor_group || "B";
  const rotationStart = settings.rotation_start || "2026-01-01";

  const holidayMap = {};
  for (const h of holidays) {
    holidayMap[h.date] = h;
  }

  const weekOverrideSet = new Set(
    weekOverrides.filter((w) => w.direction === "inverter").map((w) => getMondayOfWeek(w.week_start))
  );

  const dutyOverrideMap = {};
  for (const d of dutyOverrides) {
    dutyOverrideMap[`${d.date}:${d.kind}`] = d.team_id;
  }

  // Helper: Which group works Mon-Fri in the week of `iso`?
  function getMonFriGroupForDate(iso) {
    const weekMonday = getMondayOfWeek(iso);
    const weeksDiff = Math.round(diffDays(anchorMonday, weekMonday) / 7);
    const isEven = ((weeksDiff % 2) + 2) % 2 === 0;
    let monFriGroup = isEven ? anchorGroup : anchorGroup === "A" ? "B" : "A";
    if (weekOverrideSet.has(weekMonday)) {
      monFriGroup = monFriGroup === "A" ? "B" : "A";
    }
    return monFriGroup;
  }

  // Pre-calculate automatic rotation from rotationStart up to endIso
  const simStart = rotationStart < startIso ? rotationStart : startIso;
  const allSimDays = listDaysInRange(simStart, endIso);

  const sundayDutyCounts = {};
  const lastSundayWorked = {};
  for (const t of campoTeams) {
    sundayDutyCounts[t.id] = 0;
    lastSundayWorked[t.id] = "1970-01-01";
  }

  let holidayRotationIdx = 0;

  // Determine Mateus folga Sunday for each month
  const mateusFolgaByMonth = {};
  for (const d of settings.mateus_folga_dates || []) {
    if (d) mateusFolgaByMonth[d.slice(0, 7)] = d;
  }

  // Pre-compute Atendimento Sunday duty per month (starting from rotationStart month):
  // Continuous rotation across all attendants in order (Alex -> João -> Leandro -> Victor) without repeating.
  // If the 1st Sunday of the month falls on that person's only day off (meaning their group works Tue-Sat that week), their duty moves to the following Sunday!
  const atendimentoAssignmentByMonth = {};
  const sundaysByMonth = {};
  const rotationStartMonth = rotationStart.slice(0, 7);
  for (const iso of allSimDays) {
    if (getWeekday(iso) === 0) {
      const mk = iso.slice(0, 7);
      if (mk < rotationStartMonth) continue;
      if (!sundaysByMonth[mk]) sundaysByMonth[mk] = [];
      sundaysByMonth[mk].push(iso);
    }
  }

  let atendimentoMonthIdx = 0;
  for (const [mk, monthSundays] of Object.entries(sundaysByMonth)) {
    if (atendimentoTeams.length === 0 || monthSundays.length === 0) continue;
    const attendant =
      atendimentoTeams[atendimentoMonthIdx % atendimentoTeams.length];
    atendimentoMonthIdx++;

    const configuredSunday = mateusFolgaByMonth[mk];
    let targetSun =
      configuredSunday && monthSundays.includes(configuredSunday)
        ? configuredSunday
        : monthSundays[0];

    if (!configuredSunday) {
      const monFriGrp = getMonFriGroupForDate(targetSun);
      if (attendant.group !== monFriGrp && monthSundays.length > 1) {
        targetSun = monthSundays[1];
      }
    }

    atendimentoAssignmentByMonth[targetSun] = attendant.id;
  }

  const autoDutyByDate = {}; // date -> { campo_team_id, atendimento_team_id }

  for (const iso of allSimDays) {
    const weekday = getWeekday(iso);
    const holiday = holidayMap[iso] || null;

    // 1. Sunday duty calculation:
    // Balanced rotation across campo teams, preferring the group on Mon-Fri that week,
    // tie-breaking by lowest sundayDutyCounts, then oldest lastSundayWorked, then team order!
    if (weekday === 0) {
      let chosenCampoId = dutyOverrideMap[`${iso}:campo`] || null;
      if (!chosenCampoId && campoTeams.length > 0 && iso >= rotationStart) {
        const monFriGroup = getMonFriGroupForDate(iso);
        const preferred = campoTeams.filter((t) => t.group === monFriGroup);
        const pool = preferred.length > 0 ? preferred : campoTeams;
        const sorted = [...pool].sort((a, b) => {
          const countDiff =
            (sundayDutyCounts[a.id] || 0) - (sundayDutyCounts[b.id] || 0);
          if (countDiff !== 0) return countDiff;
          if (lastSundayWorked[a.id] !== lastSundayWorked[b.id]) {
            return lastSundayWorked[a.id].localeCompare(lastSundayWorked[b.id]);
          }
          return a.order - b.order;
        });
        chosenCampoId = sorted[0].id;
      }

      if (chosenCampoId) {
        sundayDutyCounts[chosenCampoId] =
          (sundayDutyCounts[chosenCampoId] || 0) + 1;
        lastSundayWorked[chosenCampoId] = iso;
      }

      // Atendimento Sunday duty
      const chosenAtendimentoId =
        dutyOverrideMap[`${iso}:atendimento`] ||
        atendimentoAssignmentByMonth[iso] ||
        null;

      autoDutyByDate[iso] = {
        campo_team_id: chosenCampoId,
        atendimento_team_id: chosenAtendimentoId,
      };
    }

    // 2. Non-Sunday Holiday duty calculation (continuous rotation across all 6 campo duos in order 1..6)
    if (
      weekday !== 0 &&
      holiday &&
      holiday.type !== "facultativo" &&
      iso >= rotationStart
    ) {
      let chosenHolidayCampoId =
        dutyOverrideMap[`${iso}:holiday`] ||
        dutyOverrideMap[`${iso}:campo`] ||
        null;
      if (!chosenHolidayCampoId && campoTeams.length > 0) {
        chosenHolidayCampoId =
          campoTeams[holidayRotationIdx % campoTeams.length].id;
      }
      holidayRotationIdx++;
      autoDutyByDate[iso] = {
        ...(autoDutyByDate[iso] || {}),
        campo_team_id: chosenHolidayCampoId,
      };
    }
  }

  // Index absences & manual overrides for fast lookup
  const overridesByDateTeam = {};
  const overridesByDate = {};
  for (const ovr of overrides) {
    overridesByDateTeam[`${ovr.date}:${ovr.team_id}`] = ovr;
    if (!overridesByDate[ovr.date]) overridesByDate[ovr.date] = [];
    overridesByDate[ovr.date].push(ovr);
  }

  function findAbsences(teamId, iso) {
    return absences.filter(
      (a) => a.team_id === teamId && a.start_date <= iso && iso <= a.end_date
    );
  }

  function getTeamMembers(team) {
    return team.members?.length
      ? team.members
      : team.name.split("/").map((s) => s.trim()).filter(Boolean);
  }

  function normalizeNameForMatch(name) {
    return String(name || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function findMatchingMember(members, targetName) {
    if (!targetName || !Array.isArray(members) || members.length === 0) {
      return null;
    }
    const targetNorm = normalizeNameForMatch(targetName);
    if (!targetNorm) return null;

    // 1. Exact match (case & accent insensitive, plus Alison/Alisson alias)
    const exact = members.find((m) => {
      const mNorm = normalizeNameForMatch(m);
      return (
        mNorm === targetNorm ||
        (targetNorm === "alisson" && mNorm === "alison") ||
        (targetNorm === "alison" && mNorm === "alisson")
      );
    });
    if (exact) return exact;

    // 2. Parenthetical nickname/alias match (e.g. "Tilú" <-> "Victor H. (Tilú)")
    const aliasMatches = members.filter((m) => {
      const mNorm = normalizeNameForMatch(m);
      const mParen = mNorm.match(/\(([^)]+)\)/)?.[1]?.trim();
      const tParen = targetNorm.match(/\(([^)]+)\)/)?.[1]?.trim();
      if (mParen && mParen === targetNorm) return true;
      if (tParen && tParen === mNorm) return true;
      if (mParen && tParen && mParen === tParen) return true;
      return false;
    });
    if (aliasMatches.length === 1) return aliasMatches[0];

    return null;
  }

  // Build final requested range
  const rangeDays = listDaysInRange(startIso, endIso);
  const daysResult = {};

  for (const iso of rangeDays) {
    const weekday = getWeekday(iso); // 0=Sun, 1=Mon, ..., 6=Sat
    const holiday = holidayMap[iso] || null;
    const isRealHoliday = Boolean(holiday && holiday.type !== "facultativo");
    const monFriGroup = getMonFriGroupForDate(iso);
    const dutyInfo = autoDutyByDate[iso] || {};

    let campoDutyTeamId = dutyInfo.campo_team_id || null;
    let atendimentoDutyTeamId = dutyInfo.atendimento_team_id || null;
    let campoDutyLabel = null;
    let atendimentoDutyLabel = null;

    const teamStatuses = {};

    for (const team of activeTeams) {
      const isMonFri = team.group === monFriGroup;
      let baseStatus = "folga";

      if (weekday === 0) {
        // Sunday
        if (team.kind === "campo" && campoDutyTeamId === team.id) {
          baseStatus = "plantao_domingo";
        } else if (team.kind === "atendimento" && atendimentoDutyTeamId === team.id) {
          baseStatus = "plantao_domingo";
        } else {
          baseStatus = "folga";
        }
      } else if (isRealHoliday) {
        // Non-Sunday official holiday
        if (team.kind === "campo" && campoDutyTeamId === team.id) {
          baseStatus = "plantao_feriado";
        } else {
          baseStatus = "feriado";
        }
      } else {
        // Regular Mon-Sat (including ponto facultativo)
        if (isMonFri) {
          baseStatus = weekday >= 1 && weekday <= 5 ? "trabalha" : "folga";
        } else {
          baseStatus = weekday >= 2 && weekday <= 6 ? "trabalha" : "folga";
        }
      }

      let finalStatus = baseStatus;
      let note = null;
      let customName = null;
      const members = getTeamMembers(team);
      const memberStatuses = {};
      const memberNotes = {};
      const memberNoteExplicit = {};
      const memberSwapRole = {};
      for (const m of members) {
        memberStatuses[m] = baseStatus;
      }

      // Apply Vacation / Absence (whole team or single member of the duo)
      const dayAbsences = findAbsences(team.id, iso);
      let activeRemainingMembers = [...members];
      const individualAbsentMembers = new Set();

      for (const absence of dayAbsences) {
        const absStatus = absence.kind === "ausencia" ? "ausencia" : "ferias";
        note = absence.note || note;

        const matchedAbsMember = findMatchingMember(members, absence.member);
        if (absence.member && matchedAbsMember) {
          // Only 1 person of the duo is on vacation/absence!
          individualAbsentMembers.add(matchedAbsMember);
          memberStatuses[matchedAbsMember] = absStatus;
          if (absence.note) {
            memberNotes[matchedAbsMember] = absence.note;
            memberNoteExplicit[matchedAbsMember] = true;
          }
          activeRemainingMembers = activeRemainingMembers.filter(
            (m) => m !== matchedAbsMember
          );
          if (absence.substitute_member) {
            activeRemainingMembers.push(absence.substitute_member);
            const subInOtherTeam = activeTeams.some(
              (t) =>
                t.id !== team.id &&
                Boolean(
                  findMatchingMember(getTeamMembers(t), absence.substitute_member)
                )
            );
            if (!subInOtherTeam) {
              memberStatuses[absence.substitute_member] =
                baseStatus === "folga" ? "troca" : baseStatus;
              if (absence.note) {
                memberNotes[absence.substitute_member] = absence.note;
                memberNoteExplicit[absence.substitute_member] = true;
              }
            }
          }
          finalStatus = absStatus;
          if (
            ["trabalha", "plantao_domingo", "plantao_feriado", "alteracao"].includes(
              baseStatus
            )
          ) {
            const workingStr =
              activeRemainingMembers.length > 0
                ? `${activeRemainingMembers.join(" / ")} (trabalha)`
                : "";
            customName = `${matchedAbsMember} (${
              absStatus === "ferias" ? "Férias" : "Ausente"
            })${workingStr ? ` · ${workingStr}` : ""}`;
          } else {
            customName = `${matchedAbsMember} (${
              absStatus === "ferias" ? "Férias" : "Ausente"
            })`;
          }
        } else {
          // Whole team is on vacation/absence
          finalStatus = absStatus;
          for (const m of members) {
            memberStatuses[m] = absStatus;
            if (absence.note) {
              memberNotes[m] = absence.note;
              memberNoteExplicit[m] = true;
            }
          }
        }
      }

      // Apply Manual ScheduleOverride (whole team or single member of the duo)
      const teamOverrides = (overridesByDate[iso] || []).filter(
        (o) => o.team_id === team.id
      );

      for (const ovr of teamOverrides) {
        finalStatus = ovr.status;
        note = ovr.note || note;
        const dutyActiveStatus =
          weekday === 0
            ? "plantao_domingo"
            : isRealHoliday
            ? "plantao_feriado"
            : ovr.status === "troca"
            ? "troca"
            : ovr.status;
        const restDayStatus = isRealHoliday ? "feriado" : "folga";

        const matchedOvrMember = findMatchingMember(members, ovr.member);
        const matchedOvrMemberOut = findMatchingMember(members, ovr.member_out);

        if (ovr.custom_name && ovr.status === "troca") {
          // When custom_name is present on a duty swap (e.g. "Lucas / Alison"),
          // any member of this team whose name is in custom_name is ON DUTY (Plantão),
          // while any member of this team NOT in custom_name is OFF (Folga/Feriado)!
          const customList = ovr.custom_name
            .split("/")
            .map((s) => s.trim())
            .filter(Boolean);

          const outMembers = [];
          for (const m of members) {
            const isWorkingInCustom = customList.some((cn) =>
              Boolean(findMatchingMember([m], cn))
            );
            if (isWorkingInCustom) {
              memberStatuses[m] = dutyActiveStatus;
            } else {
              memberStatuses[m] = restDayStatus;
              outMembers.push(m);
            }
          }

          // Attribute the swap note ONLY to the member(s) who actually swapped out (or whole team if both swapped)
          if (matchedOvrMemberOut) {
            memberSwapRole[matchedOvrMemberOut] = "out";
            if (ovr.note) {
              memberNotes[matchedOvrMemberOut] = ovr.note;
              memberNoteExplicit[matchedOvrMemberOut] = true;
            }
          } else if (outMembers.length > 0 && outMembers.length < members.length) {
            for (const om of outMembers) {
              memberSwapRole[om] = "out";
              if (ovr.note) {
                memberNotes[om] = ovr.note;
                memberNoteExplicit[om] = true;
              }
            }
          } else {
            for (const m of members) {
              memberSwapRole[m] = "team";
              if (ovr.note) {
                memberNotes[m] = ovr.note;
                memberNoteExplicit[m] = true;
              }
            }
          }
        } else if (ovr.member && matchedOvrMember) {
          // Individual member adjustment
          memberStatuses[matchedOvrMember] = ovr.status;
          if (ovr.note) {
            memberNotes[matchedOvrMember] = ovr.note;
            memberNoteExplicit[matchedOvrMember] = true;
          }
          if (ovr.status === "troca") {
            memberSwapRole[matchedOvrMember] = "out";
          }
          // If this is a partial vacation/absence with custom_name naming a partner as working (e.g. "Igor / Tilú"),
          // ensure that partner stays working even if a team-wide absence also overlapped this day.
          if (
            (ovr.status === "ferias" || ovr.status === "ausencia") &&
            ovr.custom_name &&
            members.length > 1
          ) {
            const customParts = ovr.custom_name
              .split("/")
              .map((s) => s.trim())
              .filter(Boolean);
            for (const m of members) {
              if (
                m !== matchedOvrMember &&
                customParts.some((cp) => Boolean(findMatchingMember([m], cp)))
              ) {
                memberStatuses[m] =
                  baseStatus === "folga" || baseStatus === "feriado"
                    ? "trabalha"
                    : baseStatus;
              }
            }
          }
        } else if (ovr.member_out && matchedOvrMemberOut) {
          // Smart 1-person swap: member_out rested, the remaining partner of this team worked their scheduled duty
          for (const m of members) {
            memberStatuses[m] =
              m === matchedOvrMemberOut ? restDayStatus : dutyActiveStatus;
          }
          memberSwapRole[matchedOvrMemberOut] = "out";
          if (ovr.note) {
            memberNotes[matchedOvrMemberOut] = ovr.note;
            memberNoteExplicit[matchedOvrMemberOut] = true;
          }
        } else {
          // No specific member chosen ("A dupla toda"):
          // If status is ferias/ausencia on a multi-member team, avoid clobbering a partner who is
          // explicitly listed as working in custom_name (e.g. "Igor / Tilú") or when an individual
          // absence on the same day already identified who is out.
          let partialTargets = null;
          let workingInCustom = [];
          if (
            (ovr.status === "ferias" || ovr.status === "ausencia") &&
            members.length > 1
          ) {
            if (ovr.custom_name) {
              const customParts = ovr.custom_name
                .split("/")
                .map((s) => s.trim())
                .filter(Boolean);
              workingInCustom = members.filter((m) =>
                customParts.some((cp) => Boolean(findMatchingMember([m], cp)))
              );
              const absentFromCustom = members.filter(
                (m) => !workingInCustom.includes(m)
              );
              if (workingInCustom.length > 0 && absentFromCustom.length > 0) {
                partialTargets = absentFromCustom;
              }
            }
            if (
              !partialTargets &&
              individualAbsentMembers.size > 0 &&
              individualAbsentMembers.size < members.length
            ) {
              partialTargets = [...individualAbsentMembers];
            }
          }

          if (partialTargets) {
            for (const wm of workingInCustom) {
              memberStatuses[wm] =
                baseStatus === "folga" || baseStatus === "feriado"
                  ? "trabalha"
                  : baseStatus;
              delete memberNotes[wm];
              delete memberNoteExplicit[wm];
            }
            for (const targetM of partialTargets) {
              memberStatuses[targetM] = ovr.status;
              if (ovr.note) {
                memberNotes[targetM] = ovr.note;
                memberNoteExplicit[targetM] = true;
              }
            }
          } else {
            for (const m of members) {
              memberStatuses[m] =
                ovr.status === "troca" ? dutyActiveStatus : ovr.status;
              if (ovr.status === "troca") {
                memberSwapRole[m] = "team";
              }
              if (ovr.note) {
                memberNotes[m] = ovr.note;
                memberNoteExplicit[m] = true;
              }
            }
          }
        }

        if (ovr.custom_name) {
          customName = ovr.custom_name;
        }
      }

      // When a duo has mixed statuses (e.g. Welliton on Férias while Igor works normal),
      // keep the team badge reflecting active work instead of marking the whole duo as "Férias"/"Ausência".
      const allMemberSts = Object.values(memberStatuses);
      const uniqueMemberSts = new Set(allMemberSts);
      if (uniqueMemberSts.size > 1 && finalStatus !== "troca") {
        const workingPriority = [
          "plantao_feriado",
          "plantao_domingo",
          "alteracao",
          "trabalha",
        ];
        const activeSt = workingPriority.find((st) => allMemberSts.includes(st));
        if (activeSt) {
          finalStatus = activeSt;
        } else if (allMemberSts.includes("ferias")) {
          finalStatus = "ferias";
        } else if (allMemberSts.includes("ausencia")) {
          finalStatus = "ausencia";
        }
      }

      teamStatuses[team.id] = {
        status: finalStatus,
        base_status: baseStatus,
        note,
        custom_name: customName,
        member_statuses: memberStatuses,
        member_notes: memberNotes,
        member_note_explicit: memberNoteExplicit,
        member_swap_role: memberSwapRole,
      };
    }

    // 2. Also check if any team override or absence on this day specifies an external substitute (member_in or substitute_member)
    // and update that substitute's own team card so it clearly shows they worked + an automatic explanatory note!
    for (const team of activeTeams) {
      const ovrs = (overridesByDate[iso] || []).filter(
        (o) => o.team_id === team.id
      );
      for (const ovr of ovrs) {
        if (ovr.member_in) {
          let matchedSub = null;
          const targetTeam = activeTeams.find((t) => {
            matchedSub = findMatchingMember(getTeamMembers(t), ovr.member_in);
            return Boolean(matchedSub);
          });
          if (targetTeam && matchedSub && teamStatuses[targetTeam.id]?.member_statuses) {
            const targetEntry = teamStatuses[targetTeam.id];
            const currentSubStatus = targetEntry.member_statuses[matchedSub];

            // Never overwrite someone who is already on vacation or absent (e.g. if an admin created a
            // manual override on the substitute's team and selected the absent person in "Substituto")
            if (currentSubStatus === "ferias" || currentSubStatus === "ausencia") {
              continue;
            }

            const subPrevBase = targetEntry.base_status;
            const dutyActiveStatus =
              weekday === 0
                ? "plantao_domingo"
                : isRealHoliday
                ? "plantao_feriado"
                : subPrevBase === "folga"
                ? "alteracao"
                : "trabalha";
            targetEntry.member_statuses[matchedSub] = dutyActiveStatus;

            const outPerson = ovr.member || ovr.member_out || team.name;
            const defaultSubNote = `${matchedSub} trabalhou cobrindo ${outPerson} (equipe ${team.name})${
              subPrevBase === "folga" ? " em seu dia de folga" : ""
            }`;
            const subNote = ovr.note || defaultSubNote;

            // Attach the note & swap role ONLY to the substitute member, never to their partner!
            // Preserve an explicit note already set on the substitute's own team unless this is a swap.
            if (ovr.status === "troca" || !targetEntry.member_notes[matchedSub]) {
              targetEntry.member_notes[matchedSub] = subNote;
              targetEntry.member_note_explicit[matchedSub] = true;
            }
            if (ovr.status === "troca") {
              targetEntry.member_swap_role[matchedSub] = "in";
            }

            if (targetTeam.id !== team.id) {
              if (ovr.status === "troca") {
                targetEntry.status = "troca";
                if (ovr.custom_name) {
                  targetEntry.custom_name = ovr.custom_name;
                }
                targetEntry.note =
                  ovr.note || targetEntry.note || defaultSubNote;
              } else {
                if (targetEntry.status === "folga") {
                  targetEntry.status = "alteracao";
                }
                targetEntry.note =
                  targetEntry.note || ovr.note || defaultSubNote;
              }
            }
          }
        }
      }

      const dayAbsences = findAbsences(team.id, iso);
      for (const abs of dayAbsences) {
        if (abs.substitute_member) {
          let matchedSub = null;
          const targetTeam = activeTeams.find((t) => {
            matchedSub = findMatchingMember(
              getTeamMembers(t),
              abs.substitute_member
            );
            return Boolean(matchedSub);
          });
          if (targetTeam && matchedSub && teamStatuses[targetTeam.id]?.member_statuses) {
            const targetEntry = teamStatuses[targetTeam.id];
            const currentSubStatus = targetEntry.member_statuses[matchedSub];
            if (currentSubStatus === "ferias" || currentSubStatus === "ausencia") {
              continue;
            }

            const subPrevBase = targetEntry.base_status;
            const dutyActiveStatus =
              weekday === 0
                ? "plantao_domingo"
                : isRealHoliday
                ? "plantao_feriado"
                : subPrevBase === "folga"
                ? "alteracao"
                : "trabalha";
            targetEntry.member_statuses[matchedSub] = dutyActiveStatus;

            const outPerson = abs.member || team.name;
            const defaultSubNote = `${matchedSub} trabalhou cobrindo férias/ausência de ${outPerson}${
              subPrevBase === "folga" ? " em seu dia de folga" : ""
            }`;
            const subNote = abs.note || defaultSubNote;

            // Attach the note ONLY to the substitute member, never to their partner!
            if (!targetEntry.member_notes[matchedSub]) {
              targetEntry.member_notes[matchedSub] = subNote;
              targetEntry.member_note_explicit[matchedSub] = true;
            }

            if (targetTeam.id !== team.id) {
              if (targetEntry.status === "folga") {
                targetEntry.status = "alteracao";
              }
              targetEntry.note =
                targetEntry.note || abs.note || defaultSubNote;
            }
          }
        }
      }
    }

    // Resolve pill display labels for the calendar cell
    const dayOverrides = overridesByDate[iso] || [];
    const trocaOverride = dayOverrides.find((o) => o.status === "troca" && o.custom_name);

    if (trocaOverride) {
      campoDutyLabel = trocaOverride.custom_name;
    } else if (campoDutyTeamId) {
      const t = activeTeams.find((x) => x.id === campoDutyTeamId);
      const tOvr = overridesByDateTeam[`${iso}:${campoDutyTeamId}`];
      campoDutyLabel = tOvr?.custom_name || t?.name || null;
    }

    if (atendimentoDutyTeamId) {
      const t = activeTeams.find((x) => x.id === atendimentoDutyTeamId);
      const tOvr = overridesByDateTeam[`${iso}:${atendimentoDutyTeamId}`];
      atendimentoDutyLabel = tOvr?.custom_name || (t ? `${t.name} · plantão` : null);
    }

    daysResult[iso] = {
      date: iso,
      weekday,
      mon_fri_group: monFriGroup,
      holiday,
      campo_team_id: campoDutyTeamId,
      atendimento_team_id: atendimentoDutyTeamId,
      campo_duty_label: campoDutyLabel,
      atendimento_duty_label: atendimentoDutyLabel,
      has_troca: Boolean(trocaOverride || dayOverrides.some((o) => o.status === "troca")),
      teams: teamStatuses,
    };
  }

  return {
    startIso,
    endIso,
    days: daysResult,
  };
}

// ============================================================================
// Monthly Team Summary & Employee Workday Aggregator
// ============================================================================
export function buildMonthlyReport(calendarData, teams) {
  const activeTeams = [...teams]
    .filter((t) => t.active !== false)
    .sort((a, b) => (a.kind === b.kind ? a.order - b.order : a.kind === "campo" ? -1 : 1));

  const rows = activeTeams.map((team) => {
    const counts = {
      trabalha: 0,
      folga: 0,
      plantao_domingo: 0,
      plantao_feriado: 0,
      troca: 0,
      feriado: 0,
      alteracao: 0,
      ferias: 0,
      ausencia: 0,
      total_trabalhado: 0,
    };

    for (const day of Object.values(calendarData.days)) {
      const st = day.teams?.[team.id]?.status || "folga";
      if (counts[st] !== undefined) counts[st]++;
      if (["trabalha", "plantao_domingo", "plantao_feriado", "troca", "alteracao"].includes(st)) {
        counts.total_trabalhado++;
      }
    }

    return {
      team,
      ...counts,
    };
  });

  // Extract chronological list of duties in the month
  const duties = [];
  const sortedDays = Object.values(calendarData.days).sort((a, b) => a.date.localeCompare(b.date));
  for (const day of sortedDays) {
    if (day.weekday === 0 && (day.campo_duty_label || day.campo_team_id)) {
      duties.push({
        date: day.date,
        kind: day.has_troca ? "Troca de plantão (Domingo)" : "Plantão de domingo",
        team_id: day.campo_team_id,
        label: day.campo_duty_label,
      });
    }
    if (day.weekday === 0 && (day.atendimento_duty_label || day.atendimento_team_id)) {
      const t = activeTeams.find((x) => x.id === day.atendimento_team_id);
      duties.push({
        date: day.date,
        kind: "Atendimento (Domingo)",
        team_id: day.atendimento_team_id,
        label: t?.name || day.atendimento_duty_label,
      });
    }
    if (day.weekday !== 0 && day.holiday && day.holiday.type !== "facultativo" && (day.campo_duty_label || day.campo_team_id)) {
      duties.push({
        date: day.date,
        kind: day.has_troca ? `Trabalhou na Troca do Feriado (${day.holiday.name})` : `Plantão feriado (${day.holiday.name})`,
        team_id: day.campo_team_id,
        label: day.campo_duty_label,
      });
    }
  }

  return { rows, duties };
}

// Individual Employee breakdown (splits duos like "Lucas / Felipe" and accounts for custom_name swaps like "Lucas / Alison")
export function buildEmployeeWorkdaySummary(calendarData, teams, services = []) {
  const activeTeams = teams.filter((t) => t.active !== false);
  const employeeMap = {};

  function ensureEmployee(name, team) {
    const clean = name.trim();
    if (!clean) return null;
    if (!employeeMap[clean]) {
      employeeMap[clean] = {
        name: clean,
        teamId: team?.id || "",
        teamName: team?.name || "Avulso",
        kind: team?.kind || "campo",
        group: team?.group || "A",
        diasNormais: 0,
        plantoesDomingo: 0,
        plantoesFeriado: 0,
        trocasTrabalhadas: 0,
        diasAdicionais: 0,
        folgas: 0,
        feriasCount: 0,
        ausenciasCount: 0,
        feriasAusencias: 0,
        totalTrabalhado: 0,
        servicosCount: 0,
        datesWorked: [],
        occurrences: [],
      };
    }
    return employeeMap[clean];
  }

  // Register all members from teams
  for (const team of activeTeams) {
    const members = team.members?.length
      ? team.members
      : team.name.split("/").map((s) => s.trim()).filter(Boolean);
    for (const m of members) {
      ensureEmployee(m, team);
    }
  }

  const sortedDays = Object.values(calendarData.days).sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  for (const day of sortedDays) {
    const creditedOnDay = new Set();

    for (const team of activeTeams) {
      const entry = day.teams?.[team.id];
      if (!entry) continue;
      const memberStatuses = entry.member_statuses || {};
      const memberNotes = entry.member_notes || {};
      const memberNoteExplicit = entry.member_note_explicit || {};
      const memberSwapRole = entry.member_swap_role || {};

      for (const [mName, mStatus] of Object.entries(memberStatuses)) {
        const normalized =
          mName === "Alisson" && employeeMap["Alison"] ? "Alison" : mName;
        const emp = employeeMap[normalized] || ensureEmployee(normalized, team);
        if (!emp) continue;

        const dayKey = `${day.date}:${emp.name}`;
        const isExtraOffDayWork =
          mStatus === "alteracao" ||
          (entry.base_status === "folga" && mStatus === "trabalha");

        // Strictly per-member note and swap role so observations never leak to other teammates
        const mNote = memberNotes[mName] || null;
        const mHasExplicitNote = Boolean(memberNoteExplicit[mName] && mNote);
        const mSwapRole = memberSwapRole[mName] || null;

        if (
          [
            "trabalha",
            "alteracao",
            "plantao_domingo",
            "plantao_feriado",
            "troca",
          ].includes(mStatus)
        ) {
          if (creditedOnDay.has(dayKey)) continue;
          creditedOnDay.add(dayKey);

          if (mStatus === "plantao_domingo") {
            emp.plantoesDomingo++;
            emp.totalTrabalhado++;
            const isSwap = mSwapRole === "in" || mSwapRole === "team";
            emp.datesWorked.push({
              date: day.date,
              type: isSwap
                ? "Plantão de domingo (Troca)"
                : "Plantão de domingo",
              note: mNote,
            });
            emp.occurrences.push({
              date: day.date,
              badge: isSwap ? "Trabalhou na Troca (Domingo)" : "Plantão Dom.",
              color: "domingo",
              description:
                mNote ||
                (isSwap
                  ? `Trabalhou no plantão de domingo (${
                      entry.custom_name || team.name
                    })`
                  : "Plantão de domingo da escala"),
            });
          } else if (mStatus === "plantao_feriado") {
            emp.plantoesFeriado++;
            emp.totalTrabalhado++;
            const isSwap = mSwapRole === "in" || mSwapRole === "team";
            const holName = day.holiday?.name || "Feriado";
            emp.datesWorked.push({
              date: day.date,
              type: isSwap
                ? `Plantão feriado (${holName} · Troca)`
                : `Plantão feriado (${holName})`,
              note: mNote,
            });
            emp.occurrences.push({
              date: day.date,
              badge: isSwap
                ? `Trabalhou na Troca do Feriado (${holName})`
                : `Plantão Fer.`,
              color: "feriado",
              description:
                mNote ||
                `Plantão no feriado de ${holName}${
                  isSwap && entry.custom_name ? ` (${entry.custom_name})` : ""
                }`,
            });
          } else if (isExtraOffDayWork || mStatus === "troca") {
            emp.diasAdicionais++;
            emp.trocasTrabalhadas++;
            emp.totalTrabalhado++;
            emp.datesWorked.push({
              date: day.date,
              type: "Dia Adicional / Cobertura (na Folga)",
              note: mNote,
            });
            emp.occurrences.push({
              date: day.date,
              badge: "Dia Adicional (+R$)",
              color: "adicional",
              description:
                mNote ||
                "Trabalhou em dia que seria sua folga (cobertura / adicional)",
            });
          } else {
            emp.diasNormais++;
            emp.totalTrabalhado++;
            emp.datesWorked.push({
              date: day.date,
              type: "Dia normal",
              note: mNote,
            });
            if (mHasExplicitNote) {
              emp.occurrences.push({
                date: day.date,
                badge: "Observação",
                color: "normal",
                description: mNote,
              });
            }
          }
        } else if (mStatus === "ferias" || mStatus === "ausencia") {
          if (emp.teamId === team.id) {
            emp.feriasAusencias++;
            if (mStatus === "ferias") emp.feriasCount++;
            else emp.ausenciasCount++;
            emp.occurrences.push({
              date: day.date,
              badge: mStatus === "ferias" ? "Férias" : "Ausência",
              color: mStatus,
              description:
                mNote ||
                (mStatus === "ferias"
                  ? "Em período de férias"
                  : "Ausência registrada"),
            });
          }
        } else {
          if (emp.teamId === team.id && !creditedOnDay.has(dayKey)) {
            emp.folgas++;
            if (mSwapRole === "out" || mSwapRole === "team") {
              emp.occurrences.push({
                date: day.date,
                badge: "Folgou na Troca",
                color: "folga",
                description:
                  mNote ||
                  `Coberto em troca de plantão (${
                    entry.custom_name || team.name
                  })`,
              });
            } else if (mHasExplicitNote) {
              emp.occurrences.push({
                date: day.date,
                badge: "Observação",
                color: "normal",
                description: mNote,
              });
            }
          }
        }
      }
    }
  }

  // Count services per employee in this date range
  for (const srv of services) {
    if (srv.date >= calendarData.startIso && srv.date <= calendarData.endIso) {
      const list = srv.employees?.length
        ? srv.employees
        : (activeTeams.find((t) => t.id === srv.team_id)?.name || "")
            .split("/")
            .map((s) => s.trim())
            .filter(Boolean);
      for (const empName of list) {
        if (employeeMap[empName]) {
          employeeMap[empName].servicosCount++;
        }
      }
    }
  }

  return Object.values(employeeMap).sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "campo" ? -1 : 1;
    return b.totalTrabalhado - a.totalTrabalhado || a.name.localeCompare(b.name);
  });
}

// ============================================================================
// Brazilian National Holidays Generator for Any Year
// ============================================================================
export function generateBrazilianHolidaysForYear(year) {
  const y = Number(year);
  // Meeus/Jones/Butcher Easter algorithm
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  const easterIso = `${y}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const carnavalMon = addDays(easterIso, -48);
  const carnavalTue = addDays(easterIso, -47);
  const goodFriday = addDays(easterIso, -2);
  const corpusChristi = addDays(easterIso, 60);

  return [
    { id: `hol-${y}-01-01`, date: `${y}-01-01`, name: "Confraternização Universal", type: "nacional" },
    { id: `hol-${carnavalMon}`, date: carnavalMon, name: "Carnaval (segunda)", type: "facultativo" },
    { id: `hol-${carnavalTue}`, date: carnavalTue, name: "Carnaval (terça)", type: "facultativo" },
    { id: `hol-${goodFriday}`, date: goodFriday, name: "Sexta-feira Santa", type: "nacional" },
    { id: `hol-${y}-04-21`, date: `${y}-04-21`, name: "Tiradentes", type: "nacional" },
    { id: `hol-${y}-05-01`, date: `${y}-05-01`, name: "Dia do Trabalho", type: "nacional" },
    { id: `hol-${corpusChristi}`, date: corpusChristi, name: "Corpus Christi", type: "municipal" },
    { id: `hol-${y}-07-09`, date: `${y}-07-09`, name: "Revolução Constitucionalista (SP)", type: "estadual" },
    { id: `hol-${y}-09-07`, date: `${y}-09-07`, name: "Independência do Brasil", type: "nacional" },
    { id: `hol-${y}-10-12`, date: `${y}-10-12`, name: "Nossa Senhora Aparecida", type: "nacional" },
    { id: `hol-${y}-11-02`, date: `${y}-11-02`, name: "Finados", type: "nacional" },
    { id: `hol-${y}-11-15`, date: `${y}-11-15`, name: "Proclamação da República", type: "nacional" },
    { id: `hol-${y}-11-20`, date: `${y}-11-20`, name: "Dia da Consciência Negra", type: "nacional" },
    { id: `hol-${y}-12-13`, date: `${y}-12-13`, name: "Dia de Santa Luzia (Pinhal-SP)", type: "municipal" },
    { id: `hol-${y}-12-25`, date: `${y}-12-25`, name: "Natal", type: "nacional" },
    { id: `hol-${y}-12-27`, date: `${y}-12-27`, name: "Aniversário de Espírito Santo do Pinhal", type: "municipal" },
  ];
}
