import React, { useRef } from "react";
import {
  BarChart3,
  FileText,
  IndianRupee,
  Download,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Analytics() {
  const navigate = useNavigate();
  const reportRef = useRef();

  const exportPDF = async () => {
    const input = reportRef.current;

    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

    pdf.save("IOCL_Analytics_Report.pdf");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <div className="bg-white shadow-md px-8 py-5 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">
            Analytics
          </h1>

          <p className="text-slate-500 text-lg">
            Sponsorship performance insights
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-200 hover:bg-slate-300 transition"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <button
            onClick={exportPDF}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition"
          >
            <Download size={18} />
            Export PDF
          </button>
        </div>
      </div>

      <div ref={reportRef} className="p-8 space-y-8">
        {/* Hero */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-8 text-white shadow-xl">
          <h2 className="text-4xl font-bold mb-3">
            Sponsorship Analytics Dashboard
          </h2>

          <p className="text-xl text-blue-100">
            Real-time insights into sponsorship entries and financial allocation.
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-4">
              <FileText className="text-blue-600" size={28} />
            </div>

            <h3 className="text-4xl font-bold text-slate-900">
              128
            </h3>

            <p className="text-slate-500 text-lg">
              Total Entries
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center mb-4">
              <IndianRupee className="text-orange-500" size={28} />
            </div>

            <h3 className="text-4xl font-bold text-slate-900">
              ₹42L
            </h3>

            <p className="text-slate-500 text-lg">
              Total Sponsorship Value (Including GST)
            </p>
          </div>
        </div>

        {/* Entry Distribution */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="text-blue-600" size={28} />

            <h3 className="text-2xl font-bold text-slate-900">
              Entry Distribution
            </h3>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span>Sports</span>
                <span className="font-semibold">32</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-4">
                <div className="bg-blue-600 h-4 rounded-full w-[80%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Arts & Culture</span>
                <span className="font-semibold">18</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-4">
                <div className="bg-orange-500 h-4 rounded-full w-[45%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Educational</span>
                <span className="font-semibold">25</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-4">
                <div className="bg-green-500 h-4 rounded-full w-[62%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Social Events</span>
                <span className="font-semibold">15</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-4">
                <div className="bg-purple-500 h-4 rounded-full w-[38%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Media</span>
                <span className="font-semibold">21</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-4">
                <div className="bg-pink-500 h-4 rounded-full w-[52%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>VIP References</span>
                <span className="font-semibold">14</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-4">
                <div className="bg-red-500 h-4 rounded-full w-[35%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-slate-500 pt-6">
          Generated on {new Date().toLocaleString()}
        </div>
      </div>
    </div>
  );
}