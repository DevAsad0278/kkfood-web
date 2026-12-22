"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Users } from "lucide-react";
import { formatPKR } from "@shared/utils/format";
import { CrmShell } from "@/components/CrmShell";

interface StaffMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  salary: number;
  status: "paid" | "pending";
}

export default function CrmStaffPage() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [role, setRole] = useState("Chef");
  const [phone, setPhone] = useState("");
  const [salary, setSalary] = useState("");

  const { data: staff = [], isLoading } = useQuery<StaffMember[]>({
    queryKey: ["staff"],
    queryFn: () => fetch("/api/staff").then((r) => r.json()),
  });

  const safeStaff = Array.isArray(staff) ? staff : [];
  const totalPayroll = safeStaff.reduce((s, m) => s + m.salary, 0);

  const createMutation = useMutation({
    mutationFn: () =>
      fetch("/api/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, phone, salary: Number(salary) }),
      }).then((r) => r.json()),
    onSuccess: () => {
      setName("");
      setPhone("");
      setSalary("");
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: (m: StaffMember) =>
      fetch("/api/staff", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: m.id,
          status: m.status === "paid" ? "pending" : "paid",
        }),
      }).then((r) => r.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !salary) return;
    createMutation.mutate();
  };

  return (
    <CrmShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-brand-text">
              Staff &amp; Salaries
            </h1>
            <p className="text-sm text-brand-muted">
              Manage restaurant employees, roles, and monthly salary payouts.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-brand-border bg-white px-4 py-2.5 shadow-sm">
            <Users className="h-5 w-5 text-brand-primary" />
            <div>
              <div className="text-[11px] font-semibold text-brand-muted">
                Monthly Payroll
              </div>
              <div className="text-lg font-extrabold text-brand-text">
                {formatPKR(totalPayroll)}
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-3 rounded-2xl border border-brand-border bg-white p-4 shadow-sm sm:grid-cols-5"
        >
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Employee Name"
            className="rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
          <input
            type="text"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Role (e.g. Chef)"
            className="rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
            className="rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
          <input
            type="number"
            required
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="Salary (PKR)"
            className="rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {createMutation.isPending ? "Adding..." : "Add Staff"}
          </button>
        </form>

        <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-brand-border bg-brand-background text-xs font-bold uppercase text-brand-muted">
              <tr>
                <th className="px-4 py-3">Employee</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Salary</th>
                <th className="px-4 py-3">Salary Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-brand-muted">
                    Loading staff...
                  </td>
                </tr>
              ) : (
                safeStaff.map((m) => (
                  <tr key={m.id} className="hover:bg-brand-background/50">
                    <td className="px-4 py-3 font-semibold">{m.name}</td>
                    <td className="px-4 py-3">{m.role}</td>
                    <td className="px-4 py-3 text-brand-muted">{m.phone}</td>
                    <td className="px-4 py-3 font-bold">{formatPKR(m.salary)}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleMutation.mutate(m)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          m.status === "paid"
                            ? "bg-green-100 text-green-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {m.status === "paid" ? "Paid" : "Pending"}
                      </button>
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
