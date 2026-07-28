import { useState ,memo} from "react";
import toast from "react-hot-toast";
import api from "../services/api";
import QRCode from "react-qr-code";

function DonationCard({ campaign }) {
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState("");

  const progress =
    campaign.target_amount > 0
      ? Math.min(
          (campaign.raised_amount / campaign.target_amount) * 100,
          100
        )
      : 0;

  const donate = async () => {
    if (!amount || Number(amount) <= 0) {
      toast.error("Enter a valid amount");
      return;
    }

    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const res = await api.post(
        "/donations",
        {
          campaign_id: campaign.id,
          amount: Number(amount)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success(res.data.message);
      setShowModal(false);
     // window.location.reload();
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  const copyUPI = () => {
    navigator.clipboard.writeText(campaign.upi_id);
    toast.success("UPI ID Copied");
  };

  const shareCampaign = async () => {
    const url = window.location.href;

    if (navigator.share) {
      await navigator.share({
        title: campaign.title,
        text: campaign.description,
        url
      });
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Campaign link copied.");
    }
  };

  return (
    <>
      <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10shadow-xl overflow-hidden">
        <img className="
w-full
object-cover
rounded-2xl
"
          src={campaign.image_url || "https://placehold.co/900x400"}
          alt={campaign.title}
          className="w-full h-80 object-cover"
          loading="lazy"
decoding="async"
        />

        <div className="p-8">
          <div className="flex justify-between items-start">
            <h1 className="text-xl
md:text-2xl
lg:text-3xl font-bold text-[#2D3A2E]">{campaign.title}</h1>
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                campaign.funding_status === "completed"
                  ? "bg-green-600 text-white"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {campaign.funding_status}
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mt-8">
            <div className="bg-gray-50 rounded-2xl p-5">
              <p className="text-sm
md:text-base
text-gray-500 text-sm">Beneficiary</p>
              <h3 className="font-bold mt-2">{campaign.beneficiary_name}</h3>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <p className="text-sm
md:text-base
text-gray-500 text-sm">Contact</p>
              <h3 className="font-bold mt-2">{campaign.contact_number}</h3>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between mb-2">
              <span>₹{campaign.raised_amount}</span>
              <span>₹{campaign.target_amount}</span>
            </div>
            <div className="h-5 rounded-full bg-gray-200 overflow-hidden">
              <div
                className="bg-green-600 h-5 transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-right mt-2 text-sm text-sm
md:text-base
text-gray-500">
              {progress.toFixed(1)}% Funded
            </div>
          </div>

          <div className="mt-8 bg-green-50 rounded-2xl p-5">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm
md:text-base
text-gray-500">UPI ID</p>
                <h2 className="font-bold text-green-700">{campaign.upi_id}</h2>
              </div>
              <button onClick={copyUPI} className="bg-white border px-4 py-2 rounded-xl">
                Copy
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            {campaign.funding_status === "completed" ? (
              <button disabled className="col-span-2 bg-gray-400 text-white py-4 rounded-2xl">
                ❤️ Campaign Successfully Funded
              </button>
            ) : (
              <>
                <button
                  onClick={() => setShowModal(true)}
                  className="bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl"
                >
                  ❤️ Donate
                </button>
                <button
                  onClick={shareCampaign}
                  className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl"
                >
                  🔗 Share
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white rounded-3xl border border-[#E6ECE3] shadow-sm p-5 md:p-8 lg:p-10p-8 max-w-md w-[95%]">
            <h2 className="text-xl
md:text-2xl
lg:text-3xl font-bold">Donate</h2>
            <div className="flex justify-center my-6">
              <QRCode
                value={`upi://pay?pa=${campaign.upi_id}&pn=${campaign.beneficiary_name}&am=${amount || 0}`}
                size={180}
              />
            </div>
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border rounded-xl p-3"
            />
            <p className="mt-5 text-sm text-sm
md:text-base
text-gray-500">
              Scan the QR using any UPI App, complete payment, then click Donate.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <button onClick={donate} className="bg-green-600 text-white py-3 rounded-xl">
                Donate
              </button>
              <button onClick={() => setShowModal(false)} className="bg-gray-200 py-3 rounded-xl">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}



export default memo(DonationCard);