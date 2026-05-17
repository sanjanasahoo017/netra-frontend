import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getMySites, createSite } from "../api";

function Dashboard() {
  const navigate = useNavigate();
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  // localStorage se user ka naam lo
  const user = JSON.parse(localStorage.getItem("user"));

  // Backend se sites fetch karo
  useEffect(() => {
    const fetchSites = async () => {
      try {
        const res = await getMySites();
        setSites(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSites();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // New site banao
  const handleCreateSite = async () => {
    const siteName = prompt("Site ka naam likho (e.g. my-portfolio):");
    if (!siteName) return;

    try {
      setCreating(true);
      const res = await createSite({ siteName });
      setSites([...sites, res.data]);
    } catch (error) {
      alert(error?.response?.data?.message || "Site create nahi hui");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-100 px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold"
            style={{ background: "linear-gradient(135deg, #534AB7, #1D9E75)" }}>
            N
          </div>
          <span className="text-lg font-semibold text-gray-900">Netra</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">Hi, {user?.name} 👋</span>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-red-500"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Websites</h1>
            <p className="text-sm text-gray-500 mt-1">Apni saari websites yahan manage karo</p>
          </div>
          <button
            onClick={handleCreateSite}
            disabled={creating}
            className="bg-purple-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-50"
          >
            {creating ? "Creating..." : "+ New Website"}
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-sm text-gray-400 text-center mt-20">Loading sites...</p>
        )}

        {/* Sites Grid */}
        {!loading && (
          <div className="grid grid-cols-3 gap-5">

            {sites.map((site, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-5 hover:border-purple-200 hover:shadow-sm transition-all">

                <div className="w-full h-28 bg-gradient-to-br from-purple-50 to-teal-50 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-3xl">🌐</span>
                </div>

                <h3 className="text-sm font-semibold text-gray-900 mb-1">{site.siteName}</h3>
                <p className="text-xs text-gray-400 mb-3">{site.siteName}.netra.io</p>

                <div className="flex items-center justify-between">
                  <span className="text-xs px-2 py-1 rounded-full font-medium bg-green-50 text-green-600">
                    Active
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(site.updatedAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex gap-2 mt-4">
                 <button
                 onClick={() => navigate(`/editor/${site._id}`)}
                  className="flex-1 text-xs border border-gray-200 text-gray-600 py-1.5 rounded-lg hover:border-purple-400 hover:text-purple-600"
                >
                  Edit
                </button>
                  <button className="flex-1 text-xs bg-purple-600 text-white py-1.5 rounded-lg hover:bg-purple-700">
                    View
                  </button>
                </div>

              </div>
            ))}

            {/* Create New Card */}
            <div
              onClick={handleCreateSite}
              className="bg-white rounded-xl border border-dashed border-gray-200 p-5 flex flex-col items-center justify-center hover:border-purple-400 cursor-pointer transition-all min-h-48"
            >
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center mb-3">
                <span className="text-purple-600 text-xl font-light">+</span>
              </div>
              <p className="text-sm font-medium text-gray-700">New Website</p>
              <p className="text-xs text-gray-400 mt-1">Template se shuru karo</p>
            </div>

          </div>
        )}

        {/* No sites */}
        {!loading && sites.length === 0 && (
          <p className="text-sm text-gray-400 text-center mt-20">
            Abhi koi site nahi hai — "+ New Website" pe click karo!
          </p>
        )}

      </div>
    </div>
  );
}

export default Dashboard;