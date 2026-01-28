"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { setApiData } from "../store/apiReducer";
import { getData } from "../services/Axios";

export default function ListView() {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.apiData.data);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await getData();
        const finalData = Array.isArray(response) ? response : response.data;
        dispatch(setApiData(finalData || []));
      } catch (error) {
        console.error("Gagal mengambil data ke Redux:", error);
      }
    };

    loadData();
  }, [dispatch]);

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-lg">
        <div className="mb-4 border-b border-zinc-800">
          <h2 className="text-xl text-white font-bold">Daftar Pengguna</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-zinc-800/50 text-zinc-400 text-xs uppercase">
              <tr>
                <th className="px-6 py-4 font-semibold">ID</th>
                <th className="px-6 py-4 font-semibold">Username</th>
                <th className="px-6 py-4 font-semibold">Password</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-6 py-10 text-center text-zinc-500"
                  >
                    Sedang memuat data...
                  </td>
                </tr>
              ) : (
                users.map((user: any) => (
                  <tr
                    key={user.id}
                    className="hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 text-zinc-500 font-mono text-sm">
                      #{user.id}
                    </td>
                    <td className="px-6 py-4 text-white font-medium">
                      {user.username}
                    </td>
                    <td className="px-6 py-4 text-zinc-400 font-mono text-sm">
                      {user.password.replace(/./g, "*")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
