"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Edit, Wallet } from "lucide-react";
import { formatPKR } from "@shared/utils/format";
import { CrmShell } from "@/components/CrmShell";

interface ExpenseItem {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
}

export default function CrmExpensesPage() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Ingredients");
  const [amount, setAmount] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const { data: expenses = [], isLoading } = useQuery<ExpenseItem[]>({
    queryKey: ["expenses"],
    queryFn: () => fetch("/api/expenses").then((r) => r.json()),
  });

  const safeExpenses = Array.isArray(expenses) ? expenses : [];
  const totalExpenses = safeExpenses.reduce((s, e) => s + e.amount, 0);

  const createMutation = useMutation({
    mutationFn: () =>
      fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, category, amount: Number(amount) }),
      }).then((r) => r.json()),
    onSuccess: () => {
      setTitle("");
      setAmount("");
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      fetch(`/api/expenses?id=${id}`, { method: "DELETE" }).then((r) => r.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: () =>
      fetch("/api/expenses", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          title,
          category,
          amount: Number(amount),
        }),
      }).then((r) => r.json()),
    onSuccess: () => {
      setEditingId(null);
      setTitle("");
      setAmount("");
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;
    if (editingId) {
      updateMutation.mutate();
    } else {
      createMutation.mutate();
    }
  };

  return (
    <CrmShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-brand-text">
              Daily Expenses
            </h1>
            <p className="text-sm text-brand-muted">
              Track daily ingredients, utilities, packaging, and operational costs.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5">
            <Wallet className="h-5 w-5 text-brand-primary" />
            <div>
              <div className="text-[11px] font-semibold text-brand-muted">
                Total Expenses
              </div>
              <div className="text-lg font-extrabold text-brand-primary">
                {formatPKR(totalExpenses)}
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-3 rounded-2xl border border-brand-border bg-white p-4 shadow-sm sm:grid-cols-4"
        >
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Expense description (e.g. Chicken 20kg)"
            className="rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-brand-border bg-white p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          >
            <option value="Ingredients">Ingredients</option>
            <option value="Supplies">Supplies &amp; Packaging</option>
            <option value="Utilities">Utilities (Gas / Electric)</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="number"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (PKR)"
            className="rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {createMutation.isPending ? "Adding..." : "Add Expense"}
          </button>
        </form>

        <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-brand-border bg-brand-background text-xs font-bold uppercase text-brand-muted">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-brand-muted">
                    Loading expenses...
                  </td>
                </tr>
              ) : (
                safeExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-brand-background/50">
                    <td className="px-4 py-3 text-brand-muted">{exp.date}</td>
                    <td className="px-4 py-3 font-semibold">{exp.title}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-brand-background px-2.5 py-0.5 text-xs font-semibold">
                        {exp.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-bold text-brand-primary">
                      {formatPKR(exp.amount)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(exp.id);
                            setTitle(exp.title);
                            setCategory(exp.category);
                            setAmount(String(exp.amount));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-brand-border px-2.5 py-1 text-xs font-semibold text-brand-text hover:bg-brand-background"
                        >
                          <Edit className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMutation.mutate(exp.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </CrmShell>
  );
}
