import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Building2,
  Calendar,
  IndianRupee,
  Upload,
  CheckCircle,
  ArrowLeft,
  Home,
} from "lucide-react";

export default function NewEntry() {
  const navigate = useNavigate();

  const vendorLookup = {
    "12345678": "Reliance Industries",
    "87654321": "Infosys Limited",
    "11223344": "Tata Consultancy Services",
  };

  const [formData, setFormData] = useState({
    vendorCode: "",
    vendorName: "",
    eventName: "",
    approvalOffice:
  localStorage.getItem("approvalOffice") ||
  "Indian Oil Corporation Limited - Mumbai Divisional Office",
    category: "",
    amount: "",
    startDate: "",
    endDate: "",
    vip: false,
    remarks: "",
    deliverables: "",
    approvalFile: null,
    brochureFile: null,
  });
  const [otherCategory, setOtherCategory] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
const [referenceNumber, setReferenceNumber] = useState("");

  const handleVendorCodeChange = (e) => {
    const code = e.target.value;
    const vendorName = vendorLookup[code] || formData.vendorName;

    setFormData({
      ...formData,
      vendorCode: code,
      vendorName,
    });
  };

  const handlePdfUpload = (e, field) => {
    const file = e.target.files[0];

    if (file && file.type !== "application/pdf") {
      toast.error("Only PDF files are allowed");
      return;
    }

    setFormData({
      ...formData,
      [field]: file,
    });
  };
  const generateReferenceNumber = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);

  return `IOCL-SP-${year}-${random}`;
};
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.vendorName ||
      !formData.eventName ||
      !formData.category ||
      !formData.amount ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.deliverables
    ) {
      toast.error("Please fill all mandatory fields");
      return;
    }

    const refNo = generateReferenceNumber();

setReferenceNumber(refNo);
setShowSuccessModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold text-[#0B2A5B]">
              New Sponsorship Request
            </h1>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 bg-white shadow-md px-6 py-3 rounded-2xl"
          >
            <Home size={20} />
            Go Home
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl p-10 border border-gray-100"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div>
              <label className="block font-semibold mb-2">
                Vendor Code (Optional)
              </label>
              <div className="relative">
                <Building2 className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="text"
                  value={formData.vendorCode}
                  onChange={handleVendorCodeChange}
                  className="w-full pl-14 py-4 rounded-2xl border border-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Vendor Name *
              </label>
              <input
                type="text"
                value={formData.vendorName}
                onChange={(e) =>
                  setFormData({ ...formData, vendorName: e.target.value })
                }
                className="w-full px-4 py-4 rounded-2xl border border-gray-300"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Event Name *</label>
              <input
                type="text"
                value={formData.eventName}
                onChange={(e) =>
                  setFormData({ ...formData, eventName: e.target.value })
                }
                className="w-full px-4 py-4 rounded-2xl border border-gray-300"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Approval Office</label>
              <input
                type="text"
                readOnly
                value={formData.approvalOffice}
                className="w-full px-4 py-4 rounded-2xl border bg-gray-100"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Sponsorship Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-4 py-4 rounded-2xl border border-gray-300"
              >
                <option value="">Select Category</option>
                <option>Sports</option>
<option>Arts & Culture</option>
<option>Educational</option>
<option>Social Events</option>
<option>Media</option>
<option>Others</option>
              </select>
              {formData.category === "Others" && (
  <div className="mt-4">
    <label className="block font-semibold mb-2">
      Specify Category *
    </label>

    <input
      type="text"
      value={otherCategory}
      onChange={(e) => setOtherCategory(e.target.value)}
      placeholder="Enter category"
      className="w-full px-4 py-4 rounded-2xl border border-gray-300"
    />
  </div>
)}
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Sponsorship Amount (Including GST) *
              </label>
              <div className="relative">
                <IndianRupee className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="w-full pl-14 py-4 rounded-2xl border border-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Activity Start Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData({ ...formData, startDate: e.target.value })
                  }
                  className="w-full pl-14 py-4 rounded-2xl border border-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Activity End Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData({ ...formData, endDate: e.target.value })
                  }
                  className="w-full pl-14 py-4 rounded-2xl border border-gray-300"
                />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <label className="block font-semibold mb-2">VIP Reference</label>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, vip: !formData.vip })}
              className={`relative w-16 h-9 rounded-full ${formData.vip ? "bg-orange-500" : "bg-gray-300"}`}
            >
              <span className={`absolute top-1 w-7 h-7 bg-white rounded-full ${formData.vip ? "left-8" : "left-1"}`} />
            </button>
          </div>

          <div className="mt-8">
            <label className="block font-semibold mb-2">Remarks</label>
            <textarea rows="4" className="w-full px-4 py-4 rounded-2xl border border-gray-300"
              value={formData.remarks}
              onChange={(e)=>setFormData({...formData,remarks:e.target.value})}
            />
          </div>

          <div className="mt-8">
            <label className="block font-semibold mb-2">Deliverables *</label>
            <textarea rows="4" className="w-full px-4 py-4 rounded-2xl border border-gray-300"
              value={formData.deliverables}
              onChange={(e)=>setFormData({...formData,deliverables:e.target.value})}
            />
          </div>

          {/* Approval Copy Upload */}
<div className="mt-8">
  <label className="block font-semibold mb-3">
    Upload Approval Copy / Work Order (PDF only)
  </label>

  <div className="border-2 border-dashed border-blue-300 rounded-3xl p-8 bg-blue-50 text-center hover:bg-blue-100 transition">
    <Upload className="mx-auto text-blue-500 mb-4" size={40} />

    <p className="text-gray-600 mb-4">
      Select Approval Copy / Work Order PDF
    </p>

    <input
      type="file"
      accept=".pdf"
      onChange={(e) => handlePdfUpload(e, "approvalFile")}
      className="block mx-auto"
    />

    {formData.approvalFile && (
      <p className="mt-3 text-green-600 font-medium">
        ✓ {formData.approvalFile.name}
      </p>
    )}
  </div>
</div>

          {/* Brochure Upload */}
<div className="mt-8">
  <label className="block font-semibold mb-3">
    Upload Brochure (PDF only)
  </label>

  <div className="border-2 border-dashed border-orange-300 rounded-3xl p-8 bg-orange-50 text-center hover:bg-orange-100 transition">
    <Upload className="mx-auto text-orange-500 mb-4" size={40} />

    <p className="text-gray-600 mb-4">
      Select Brochure PDF
    </p>

    <input
      type="file"
      accept=".pdf"
      onChange={(e) => handlePdfUpload(e, "brochureFile")}
      className="block mx-auto"
    />

    {formData.brochureFile && (
      <p className="mt-3 text-green-600 font-medium">
        ✓ {formData.brochureFile.name}
      </p>
    )}
  </div>
</div>

          <div className="mt-10 flex justify-between">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 bg-gray-200 px-8 py-4 rounded-2xl"
            >
              <ArrowLeft />
              Back
            </button>

            <button
              type="submit"
              className="flex items-center gap-3 bg-orange-500 text-white px-10 py-4 rounded-2xl font-semibold"
            >
              <CheckCircle />
              Submit Request
            </button>
          </div>
        </form>
      </div>
      {showSuccessModal && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white rounded-3xl p-8 w-[500px] shadow-2xl text-center">
      <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-5">
        <span className="text-4xl text-green-600">✓</span>
      </div>

      <h2 className="text-3xl font-bold text-slate-800 mb-3">
        Request Submitted Successfully
      </h2>

      <p className="text-slate-500 mb-6">
        Please save the reference number for future tracking.
      </p>

      <div className="bg-slate-100 rounded-2xl p-4 mb-6">
        <p className="text-sm text-slate-500">
          Reference Number
        </p>

        <p className="text-2xl font-bold text-blue-700">
          {referenceNumber}
        </p>
      </div>

      <div className="flex gap-3 justify-center">
        <button
          onClick={() => {
            navigator.clipboard.writeText(referenceNumber);
            toast.success("Reference copied");
          }}
          className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-xl font-medium"
        >
          Copy Reference
        </button>

        <button
          onClick={() => {
            setShowSuccessModal(false);
            navigate("/dashboard");
          }}
          className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-medium"
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}
