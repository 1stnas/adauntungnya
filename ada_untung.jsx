import { useState, useEffect } from "react";

export default function App() {
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  const [activeUser, setActiveUser] = useState("");
  const [isAuth, setIsAuth] = useState(false);
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  // LOAD
  useEffect(() => {
    if (!activeUser || !isAuth) return;
    const saved = localStorage.getItem(`omset-${activeUser}`);
    setItems(saved ? JSON.parse(saved) : []);
  }, [activeUser, isAuth]);

  // SAVE
  useEffect(() => {
    if (!activeUser) return;
    localStorage.setItem(`omset-${activeUser}`, JSON.stringify(items));
  }, [items, activeUser]);

  const handleLogin = () => {
    if (!username || !pin) return;

    const savedPin = localStorage.getItem(`pin-${username}`);

    if (!savedPin) {
      localStorage.setItem(`pin-${username}`, pin);
      setActiveUser(username);
      setIsAuth(true);
    } else if (savedPin === pin) {
      setActiveUser(username);
      setIsAuth(true);
    } else {
      alert("PIN salah!");
    }
  };

  const addItem = () => {
    if (!name || !amount) return;

    setItems([
      ...items,
      { id: Date.now(), name, amount: Number(amount), date },
    ]);

    setName("");
    setAmount("");
  };

  const total = items.reduce((sum, i) => sum + i.amount, 0);

  // LOGIN UI
  if (!isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-700">
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-[320px] text-white">
          <h1 className="text-2xl font-bold text-center mb-6">AdaUntungnya</h1>

          <input
            className="w-full p-3 rounded-xl mb-3 bg-white/20 placeholder-white/70 outline-none"
            placeholder="Nama toko"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            className="w-full p-3 rounded-xl mb-4 bg-white/20 placeholder-white/70 outline-none"
            placeholder="PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="w-full bg-white text-green-700 font-semibold py-3 rounded-xl hover:scale-105 transition"
          >
            Masuk
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="w-[380px] bg-white rounded-2xl shadow-xl p-5">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="font-bold text-lg">AdaUntungnya</h2>
            <p className="text-xs text-gray-500">{activeUser}</p>
          </div>
          <button
            onClick={() => {
              setIsAuth(false);
              setActiveUser("");
            }}
            className="text-sm text-red-500"
          >
            Keluar
          </button>
        </div>

        {/* TOTAL CARD */}
        <div className="bg-green-500 text-white p-4 rounded-xl mb-4 shadow">
          <p className="text-sm">Total Omset</p>
          <h1 className="text-2xl font-bold">
            Rp {total.toLocaleString()}
          </h1>
        </div>

        {/* FORM */}
        <div className="space-y-2 mb-4">
          <input
            className="w-full p-2 border rounded-lg"
            placeholder="Nama transaksi"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            className="w-full p-2 border rounded-lg"
            placeholder="Jumlah"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            type="date"
            className="w-full p-2 border rounded-lg"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button
            onClick={addItem}
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:scale-105 transition"
          >
            Tambah
          </button>
        </div>

        {/* LIST */}
        <div className="space-y-2 max-h-[250px] overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-center text-gray-400">Belum ada data</p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-3 border rounded-lg flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.date}</p>
                </div>
                <p className="font-bold text-green-600">
                  Rp {item.amount.toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
