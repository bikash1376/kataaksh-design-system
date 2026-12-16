/** Voltyard's planner. Pure functions, so the screen only ever draws what this returns. */
export const SLOTS = 28; // half hours, 18:00 to 08:00
export const clock = (i: number) => `${String((18 + Math.floor(i / 2)) % 24).padStart(2, "0")}:${i % 2 ? "30" : "00"}`;

export type Van = { id: string; route: string; driver: string; arrive: number; depart: number; now: number; target: number; pack: number; kw: number; first?: boolean };
export type Depot = { id: string; name: string; city: string; limit: number; max: number; building: number[]; vans: Van[] };
export type Mode = "Cheapest hours" | "On arrival";

/** Sample tariff, in rupees a unit (kWh). */
export const PRICE = Array.from({ length: SLOTS }, (_, i) => (i < 8 ? 9.2 : i < 12 ? 7.1 : i < 24 ? 5.4 : 7.1));
const building = (base: number) => Array.from({ length: SLOTS }, (_, i) => (i < 4 ? base : i < 8 ? base * 0.7 : i < 22 ? base * 0.4 : base * 0.85)).map(Math.round);
const van = (id: string, route: string, driver: string, arrive: number, depart: number, now: number, pack: number, kw: number, target = 90): Van => ({ id, route, driver, arrive, depart, now, target, pack, kw });

export const DEPOTS: Depot[] = [
  { id: "whitefield", name: "Whitefield", city: "Bengaluru", limit: 45, max: 120, building: building(30), vans: [
    van("V01", "Indiranagar", "Kabir Shah", 1, 22, 22, 60, 22), van("V02", "Koramangala", "Leela Menon", 0, 23, 34, 60, 22), van("V03", "Hebbal", "Arjun Das", 3, 21, 12, 75, 22),
    van("V04", "Electronic City", "Farah Khan", 2, 24, 41, 60, 11), van("V05", "Jayanagar", "Ravi Kumar", 5, 25, 28, 40, 11), van("V06", "Yelahanka", "Nisha Rao", 4, 20, 18, 75, 22),
    van("V07", "Airport cargo", "Tenzin Dorje", 12, 18, 9, 75, 22), van("V08", "Marathahalli", "Sana Ali", 1, 25, 52, 40, 11), van("V09", "Peenya", "Joseph Dsouza", 6, 26, 31, 60, 22), van("V10", "Sarjapur", "Meera Nair", 2, 26, 47, 40, 11)] },
  { id: "bhiwandi", name: "Bhiwandi", city: "Mumbai", limit: 60, max: 160, building: building(36), vans: [
    van("B01", "Andheri", "Imran Sheikh", 2, 23, 25, 75, 22), van("B02", "Thane", "Pooja Patil", 0, 24, 38, 60, 22), van("B03", "Navi Mumbai", "Vikram Joshi", 4, 22, 16, 75, 22), van("B04", "Dadar", "Anita Pawar", 3, 24, 44, 60, 11), van("B05", "Borivali", "Samir Gokhale", 5, 25, 30, 60, 22), van("B06", "Kalyan", "Ritu Deshmukh", 1, 26, 55, 40, 11), van("B07", "Powai", "Nikhil Rane", 6, 26, 35, 40, 11)] },
  { id: "okhla", name: "Okhla", city: "Delhi", limit: 40, max: 100, building: building(24), vans: [
    van("D01", "Saket", "Harpreet Gill", 1, 24, 33, 40, 11), van("D02", "Dwarka", "Manoj Verma", 2, 23, 21, 60, 22), van("D03", "Noida", "Zoya Siddiqui", 3, 25, 46, 60, 11), van("D04", "Rohini", "Deepak Yadav", 0, 22, 27, 60, 22), van("D05", "Gurugram", "Kavya Iyer", 5, 24, 15, 60, 22)] },
];

export type Plan = { kw: Record<string, number[]>; short: Record<string, number>; load: number[]; cost: number; peak: number; energy: number };
export const need = (v: Van) => Math.max(0, ((v.target - v.now) / 100) * v.pack);

/** Earliest departure first. Each van takes the cheapest half hours that still have room under the site limit. */
export function plan(vans: Van[], building: number[], limit: number, mode: Mode): Plan {
  const free = building.map((b) => Math.max(0, limit - b)), kw: Plan["kw"] = {}, short: Plan["short"] = {}, load = Array(SLOTS).fill(0) as number[];
  const order = [...vans].sort((a, b) => Number(!!b.first) - Number(!!a.first) || (mode === "On arrival" ? a.arrive - b.arrive : a.depart - b.depart || a.id.localeCompare(b.id)));
  let cost = 0, energy = 0;
  for (const v of order) {
    const row = Array(SLOTS).fill(0) as number[]; let left = need(v);
    const slots = Array.from({ length: Math.max(0, v.depart - v.arrive) }, (_, i) => v.arrive + i);
    if (mode === "Cheapest hours") slots.sort((a, b) => PRICE[a] - PRICE[b] || a - b);
    for (const s of slots) {
      const p = Math.min(v.kw, free[s], left * 2); if (p < 0.05) continue;
      row[s] = p; free[s] -= p; load[s] += p; left -= p / 2; cost += (p / 2) * PRICE[s]; energy += p / 2;
      if (left < 0.01) break;
    }
    kw[v.id] = row; short[v.id] = left < 0.05 ? 0 : left;
  }
  return { kw, short, load, cost, energy, peak: Math.max(...load.map((l, i) => l + building[i])) };
}
/** The lowest limit, in steps of 5, that gets every van away on time. Null if power alone can't do it. */
export function rescue(d: Depot, vans: Van[], mode: Mode) {
  for (let l = 20; l <= d.max; l += 5) if (Object.values(plan(vans, d.building, l, mode).short).every((s) => !s)) return l;
  return null;
}
/** [first slot, slot after the last] for each unbroken stretch. */
export const windows = (row: number[]) => row.reduce<[number, number][]>((w, p, i) => { if (p) { if (w.length && w[w.length - 1][1] === i) w[w.length - 1][1] = i + 1; else w.push([i, i + 1]); } return w; }, []);
