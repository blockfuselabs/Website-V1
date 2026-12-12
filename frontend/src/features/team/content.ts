import https from "node:https";
import { contentApiUrl } from "@/lib/content-api";

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image?: string | null;
  slug: string;
  social?: {
    twitter?: string | null;
    github?: string | null;
    linkedin?: string | null;
    warpcast?: string | null;
  };
}

/**
 * Public team directory: <BLOCKFUSE_API_BASE_URL>/team (separate host from
 * NEXT_PUBLIC_API_URL). Server-only — the base lives in .env, never hardcoded.
 */
export const TEAM_API_URL = contentApiUrl("/team");

interface BackendTeam {
  id: number;
  fullname: string;
  position: string;
  about: string | null;
  image: string | null;
  slug: string;
  twitter: string | null;
  github: string | null;
  linkedin: string | null;
  warpcast: string | null;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toMember(member: BackendTeam): TeamMember {
  const name = (member.fullname || "").trim();
  const slug = (member.slug || "").trim() || slugify(name);
  const normalizedName = name.toLowerCase();
  const normalizedSlug = slug.toLowerCase();
  const isITodoMember = normalizedName.includes("itodo") || normalizedSlug.includes("itodo");

  return {
    name,
    role: (member.position || "").trim(),
    bio: (member.about || "").trim(),
    image: isITodoMember ? "/engineers/itodo.jpeg" : member.image,
    slug,
    social: {
      twitter: member.twitter || null,
      github: member.github || null,
      linkedin: member.linkedin || null,
      warpcast: member.warpcast || null,
    },
  };
}

/**
 * Server-side GET for the team API.
 *
 * - family: 4 — this host's AAAA is a NAT64 prefix that Node cannot reach
 *   (Happy Eyeballs then sits on ETIMEDOUT).
 * - rejectUnauthorized: false — ZeroSSL cert on the team API host expired
 *   2026-09-09. Remove this once the cert is renewed.
 */
function getTeamJson(timeoutMs = 12000): Promise<unknown> {
  if (!TEAM_API_URL) {
    return Promise.reject(
      new Error(
        "BLOCKFUSE_API_BASE_URL is not set — add it to frontend/.env (see .env.example).",
      ),
    );
  }
  return new Promise((resolve, reject) => {
    const url = new URL(TEAM_API_URL);
    const req = https.request(
      {
        hostname: url.hostname,
        path: `${url.pathname}${url.search}`,
        method: "GET",
        family: 4,
        servername: url.hostname,
        rejectUnauthorized: false,
        headers: { Accept: "application/json" },
        timeout: timeoutMs,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          if (res.statusCode && res.statusCode >= 400) {
            reject(new Error(`Team API ${res.statusCode}`));
            return;
          }
          try {
            resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
          } catch (err) {
            reject(err);
          }
        });
      },
    );
    req.on("timeout", () => req.destroy(new Error("Team API timeout")));
    req.on("error", reject);
    req.end();
  });
}

/**
 * Editorial profile content maintained in the website so the founder's current
 * bio and social links do not depend on the separate content API being updated.
 * The upstream team record still supplies the portrait and any links not
 * overridden here.
 */
const PETER_ADAAKU_PROFILE: TeamMember = {
  name: "Peter Adaaku Jr.",
  role: "Co-founder & CEO, Blockfuse Labs",
  slug: "peter-adaaku-jr",
  bio: [
    "Peter Adaaku Jr., known in the technology community as Scar Face, is the Co-founder and CEO of Blockfuse Labs. Based in Jos, Nigeria, he leads the company’s work in engineering education, software delivery and product development. His focus is on helping African engineers develop the technical judgment and practical experience to build software people can rely on.",
    "Under his leadership, Blockfuse Labs has grown from a blockchain training initiative into an engineering company that trains developers, builds software and connects qualified engineers with employers. Through the Academy, learners build, test and deploy projects, get feedback from working engineers and learn to use AI tools while taking responsibility for the quality of their work. The Ethereum Foundation, Solana, Lisk and Base Blockchain have supported the Academy’s blockchain bootcamp cohorts so far.",
    "Peter’s technical background includes Ethereum infrastructure, smart contracts and the Optimism OP Stack. He earned an MBA with Distinction from Miva Open University, specialising in Finance. He is also the Co-founder and CEO of Tokkenly, an AI- and stablecoin-powered financial platform that helps people hold digital dollars, save, invest and make everyday payments in local currencies.",
  ].join("\n\n"),
  social: {
    twitter: "https://x.com/ScarFaceLabs",
  },
};

function isPeterAdaaku(member: { name?: string; slug?: string }): boolean {
  const name = member.name?.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  return name === "peter adaaku jr" || name === "peter adaaku junior";
}

function withPeterAdaakuProfile(team: TeamMember[]): TeamMember[] {
  const peterIndex = team.findIndex(isPeterAdaaku);

  if (peterIndex === -1) {
    return [PETER_ADAAKU_PROFILE, ...team];
  }

  return team.map((member, index) =>
    index === peterIndex
      ? {
          ...member,
          ...PETER_ADAAKU_PROFILE,
          social: { ...member.social, ...PETER_ADAAKU_PROFILE.social },
        }
      : member,
  );
}

/** API roster with locally maintained editorial overrides for Peter Adaaku. */
export async function loadTeam(): Promise<TeamMember[]> {
  if (!TEAM_API_URL) {
    console.error(
      "[team] BLOCKFUSE_API_BASE_URL is not set — add it to frontend/.env (see .env.example).",
    );
    return [PETER_ADAAKU_PROFILE];
  }
  try {
    const json = (await getTeamJson()) as {
      message?: string;
      teams?: BackendTeam[];
    };
    if (Array.isArray(json.teams)) {
      const team = json.teams.map(toMember).filter((m) => m.name);
      return withPeterAdaakuProfile(team);
    }
  } catch {
    // API unreachable — retain the locally maintained founder profile.
  }
  return [PETER_ADAAKU_PROFILE];
}

/** Single member by current slug, preserving legacy profile URLs. */
export async function loadTeamMember(slug: string): Promise<TeamMember | null> {
  const team = await loadTeam();
  const wanted = slug.toLowerCase();
  return (
    team.find((m) => m.slug.toLowerCase() === wanted) ??
    team.find((m) => slugify(m.name) === wanted) ??
    null
  );
}

/** Used by static marketing blocks when live data is not available. */
export const teamMembers: TeamMember[] = [];
