import { NextResponse } from "next/server";

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  salary: number;
  status: "paid" | "pending";
}

const devStaff: StaffMember[] = [
  { id: "st-1", name: "Muhammad Bilal", role: "Head Chef", phone: "+92 301 1112233", salary: 45000, status: "paid" },
  { id: "st-2", name: "Usman Ali", role: "Pizza Maker", phone: "+92 302 4445566", salary: 35000, status: "pending" },
  { id: "st-3", name: "Hamza Tariq", role: "Cashier / POS", phone: "+92 303 7778899", salary: 28000, status: "pending" },
  { id: "st-4", name: "Zainab Raza", role: "Delivery Rider", phone: "+92 304 9990011", salary: 25000, status: "paid" },
];

export async function GET() {
  return NextResponse.json(devStaff);
}

export async function POST(request: Request) {
  const body = await request.json();
  const created: StaffMember = {
    id: `st-${Date.now()}`,
    name: body.name,
    role: body.role,
    phone: body.phone || "N/A",
    salary: Number(body.salary),
    status: "pending",
  };
  devStaff.unshift(created);
  return NextResponse.json(created, { status: 201 });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const idx = devStaff.findIndex((s) => s.id === body.id);
  if (idx !== -1) {
    devStaff[idx].status = body.status;
    return NextResponse.json(devStaff[idx]);
  }
  return NextResponse.json({ error: "Not found" }, { status: 404 });
}
