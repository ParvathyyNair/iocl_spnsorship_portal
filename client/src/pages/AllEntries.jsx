import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import * as XLSX from "xlsx";
import {
  Search,
  Download,
  Home,
  ArrowLeft,
  FileText,
} from "lucide-react";

export default function AllEntries() {
  const navigate = useNavigate();
  const location = useLocation();

  const initialSearch =
    new URLSearchParams(location.search).get("search") || "";

  const [search, setSearch] = useState(initialSearch);

  const sampleEntries = [
    {
      vendorCode: "12345678",
      vendorName: "Reliance Industries",
      event: "Energy Summit 2025",
      category: "Sports",
      approvalOffice:
        "Indian Oil Corporation Limited - Mumbai Divisional Office",
      date: "12 Aug 2025",
      amount: "₹12,00,000",
      vip: "Yes",
      status: "Approved",
    },
    {
      vendorCode: "87654321",
      vendorName: "Infosys Limited",
      event: "Tech Leadership Forum",
      category: "Educational",
      approvalOffice:
        "Indian Oil Corporation Limited - Mumbai Divisional Office",
      date: "20 Sep 2025",
      amount: "₹8,50,000",
      vip: "No",
      status: "Pending",
    },
    {
      vendorCode: "99887766",
      vendorName: "TCS",
      event: "Corporate Meet",
      category: "Media",
      approvalOffice:
        "Indian Oil Corporation Limited - Mumbai Divisional Office",
      date: "5 Oct 2025",
      amount: "₹15,00,000",
      vip: "Yes",
      status: "Approved",
    },
  ];

  const filteredEntries = sampleEntries.filter(
    (entry) =>
      entry.vendorCode
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      entry.vendorName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      entry.event
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      entry.category
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      entry.approvalOffice
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      entry.date
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      entry.status
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const exportToExcel = () => {
    const worksheet =
      XLSX.utils.json_to_sheet(filteredEntries);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Sponsorship Entries"
    );

    XLSX.writeFile(
      workbook,
      "IOCL_Sponsorship_Entries.xlsx"
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold text-[#0B2A5B]">
              All Sponsorship Entries
            </h1>

            <p className="text-gray-500 text-xl mt-2">
              View, search and export sponsorship requests
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 bg-white shadow-md px-6 py-3 rounded-2xl hover:shadow-lg transition"
            >
              <ArrowLeft size={20} />
              Back
            </button>

            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 bg-white shadow-md px-6 py-3 rounded-2xl hover:shadow-lg transition"
            >
              <Home size={20} />
              Home
            </button>

            <button
              onClick={exportToExcel}
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl shadow-lg transition"
            >
              <Download size={20} />
              Export Excel
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search Vendor Code, Vendor Name, Event, Category, Office, Date..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full pl-14 pr-4 py-4 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#0B2A5B] text-white">
              <tr>
                <th className="text-left px-6 py-5">
                  Vendor Name
                </th>

                <th className="text-left px-6 py-5">
                  Event
                </th>

                <th className="text-left px-6 py-5">
                  Category
                </th>

                <th className="text-left px-6 py-5">
                  Approval Office
                </th>

                <th className="text-left px-6 py-5">
                  Date
                </th>

                <th className="text-left px-6 py-5">
                  Amount (Including GST)
                </th>

                <th className="text-left px-6 py-5">
                  VIP
                </th>

                <th className="text-left px-6 py-5">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredEntries.map((entry, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-blue-50 transition"
                >
                  <td className="px-6 py-5">
                    {entry.vendorName}
                  </td>

                  <td className="px-6 py-5">
                    {entry.event}
                  </td>

                  <td className="px-6 py-5">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {entry.category}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    {entry.approvalOffice}
                  </td>

                  <td className="px-6 py-5">
                    {entry.date}
                  </td>

                  <td className="px-6 py-5 font-semibold text-green-600">
                    {entry.amount}
                  </td>

                  <td className="px-6 py-5">
                    {entry.vip}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        entry.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {entry.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredEntries.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <FileText
                className="mx-auto mb-4"
                size={36}
              />
              No matching entries found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}