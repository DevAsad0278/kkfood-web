import { NextResponse } from "next/server";

export interface ExpenseItem {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
}

const devExpenses: ExpenseItem[] = [
  { id: "exp-1", title: "Fresh Chicken & Meat", category: "Ingredients", amount: 14500, date: new Date().toISOString().slice(0, 10) },
  { id: "exp-2", title: "Vegetables & Buns", category: "Ingredients", amount: 4200, date: new Date().toISOString().slice(0, 10) },
  { id: "exp-3", title: "Packaging Boxes & Bags", category: "Supplies", amount: 2800, date: new Date().toISOString().slice(0, 10) },
  { id: "exp-4", title: "Gas & Electricity", category: "Utilities", amount: 3500, date: new Date().toISOString().slice(0, 10) },
];

export async function GET() {
  return NextResponse.json(devExpenses);
}

export async function POST(request: Request) {
  const body = await request.json();
  const created: ExpenseItem = {
    id: `exp-${Date.now()}`,
    title: body.title,
    category: body.category || "General",
    amount: Number(body.amount),
    date: body.date || new Date().toISOString().slice(0, 10),
  };
  devExpenses.unshift(created);
  return NextResponse.json(created, { status: 201 });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const idx = devExpenses.findIndex((e) => e.id === body.id);
  if (idx !== -1) {
    devExpenses[idx] = {
      ...devExpenses[idx],
      title: body.title ?? devExpenses[idx].title,
      category: body.category ?? devExpenses[idx].category,
      amount: body.amount !== undefined ? Number(body.amount) : devExpenses[idx].amount,
    };
    return NextResponse.json(devExpenses[idx]);
  }
  return NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const idx = devExpenses.findIndex((e) => e.id === id);
  if (idx !== -1) devExpenses.splice(idx, 1);
  return NextResponse.json({ deleted: true });
}
