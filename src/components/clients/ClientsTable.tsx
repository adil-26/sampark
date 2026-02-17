"use client";

import Image from "next/image";
import { PlusCircle, Upload, Tag, Search } from "lucide-react";

type Contact = {
  name: string;
  client: string;
  title: string;
  email: string;
  phone: string;
};

const contacts: Contact[] = [
  { name: "Abe Bogisich", client: "Abe Bogisich", title: "Deburring Machine Operator", email: "abe.bogisich@demo.com", phone: "+1.534.905.5732" },
  { name: "Adrain Ondricka", client: "Adrain Ondricka", title: "Bill and Account Collector", email: "adrain.ondricka@demo.com", phone: "+1-510-925-0980" },
  { name: "Alta Cassin", client: "Alta Cassin", title: "Claims Adjuster", email: "alta.cassin@demo.com", phone: "(386) 854-3326" },
  { name: "Amira Connelly", client: "Koss, Stracke and Bernier", title: "Garment", email: "amira.connelly@demo.com", phone: "629-413-6954" },
  { name: "Ardella Gottlieb", client: "Bernier, Collins and Ritchie", title: "Boilermaker", email: "ardella.gottlieb@demo.com", phone: "573-970-3634" },
  { name: "Birdie Erdman", client: "Birdie Erdman", title: "Interviewer", email: "birdie.erdman@demo.com", phone: "+12169973281" },
  { name: "Blaze Rohan", client: "Blaze Rohan", title: "Captain", email: "blaze.rohan@demo.com", phone: "+1-323-201-9335" },
  { name: "Breanna Keeling", client: "Koch PLC", title: "Receptionist and Information Clerk", email: "breanna.keeling@demo.com", phone: "1-513-468-8764" },
  { name: "Camren Turcotte", client: "Weissnat, Stark and Ondricka", title: "Extruding Machine Operator", email: "camren.turcotte@demo.com", phone: "(402) 965-8252" },
  { name: "Cary Lesch", client: "Cary Lesch", title: "Forensic Investigator", email: "cary.lesch@demo.com", phone: "440.910.5418" },
];

export default function ClientsTable() {
  return (
    <div className="card p-3">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3 text-sm">
          <button className="text-[#6c7d8f]">Overview</button>
          <button className="text-[#6c7d8f]">Clients</button>
          <button className="border-b-2 border-[#334457] pb-1 font-semibold text-[#334457]">Contacts</button>
        </div>

        <div className="flex gap-2 text-sm">
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><Tag size={14} />Manage labels</button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><Upload size={14} />Import contacts</button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><PlusCircle size={14} />Add client</button>
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm text-[#607183]">
        <button className="rounded border border-[var(--border)] px-3 py-1">- Quick filters -</button>
        <div className="flex items-center gap-3">
          <button>Excel</button>
          <button>Print</button>
          <div className="relative">
            <Search size={14} className="absolute left-2 top-2 text-[#93a2b4]" />
            <input className="rounded border border-[var(--border)] py-1.5 pl-7 pr-3" placeholder="Search" />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-t border-[var(--border)]">
          <thead>
            <tr>
              <th className="table-head py-2 text-left">Name</th>
              <th className="table-head py-2 text-left">Client name</th>
              <th className="table-head py-2 text-left">Job Title</th>
              <th className="table-head py-2 text-left">Email</th>
              <th className="table-head py-2 text-left">Phone</th>
              <th className="table-head py-2" />
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.email} className="border-t border-[var(--border)]">
                <td className="table-cell py-2">
                  <div className="flex items-center gap-2">
                    <Image src="https://i.pravatar.cc/48" alt="avatar" width={22} height={22} className="rounded-full" />
                    {contact.name}
                  </div>
                </td>
                <td className="table-cell py-2">{contact.client}</td>
                <td className="table-cell py-2">{contact.title}</td>
                <td className="table-cell py-2">{contact.email}</td>
                <td className="table-cell py-2">{contact.phone}</td>
                <td className="py-2 text-right text-[#9ba9b8]">x</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm text-[#718194]">
        <div className="flex items-center gap-2">
          <select className="rounded border border-[var(--border)] px-2 py-1">
            <option>10</option>
          </select>
          <span>1-10 / 50</span>
        </div>
        <div className="flex items-center gap-3">
          <button>{"<"}</button>
          <button className="rounded border border-[var(--border)] px-2">1</button>
          <button>2</button>
          <button>3</button>
          <button>4</button>
          <button>5</button>
          <button>{">"}</button>
        </div>
      </div>
    </div>
  );
}
