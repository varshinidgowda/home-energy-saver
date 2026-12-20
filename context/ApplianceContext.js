
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { ref, onValue } from "firebase/database";
import { db } from "@/lib/firebase";

import {
  addApplianceToDB,
  updateApplianceInDB,
  deleteApplianceFromDB,
} from "@/lib/database";

import { useAuth } from "@/context/AuthContext";

const ApplianceContext = createContext();

export function ApplianceProvider({ children }) {
  const { user } = useAuth();

  const [appliances, setAppliances] = useState([]);
  const [rate, setRate] = useState(8);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // READ appliances from Firebase
  useEffect(() => {
    if (!user) {
      setAppliances([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const appliancesRef = ref(
      db,
      `users/${user.uid}/appliances`
    );

    const unsubscribe = onValue(
      appliancesRef,
      (snapshot) => {
        const data = snapshot.val();

        const list = data
          ? Object.entries(data).map(([id, value]) => ({
              id,
              ...value,
            }))
          : [];

        setAppliances(list);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError("Unable to load appliances.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // CREATE
  const addAppliance = async (appliance) => {
    if (!user) throw new Error("Please login first.");

    return await addApplianceToDB(user.uid, appliance);
  };

  // UPDATE
  const updateAppliance = async (id, appliance) => {
    if (!user) throw new Error("Please login first.");

    await updateApplianceInDB(user.uid, id, appliance);
  };

  // DELETE
  const removeAppliance = async (id) => {
    if (!user) throw new Error("Please login first.");

    await deleteApplianceFromDB(user.uid, id);
  };

  // CALCULATIONS
  const monthlyUnits = (a) =>
    (a.watts * a.hours * (a.quantity || 1) * 30) / 1000;

  const totalUnits = appliances.reduce(
    (sum, a) => sum + monthlyUnits(a),
    0
  );

  const totalCost = totalUnits * rate;

  const topConsumer = appliances.length
    ? appliances.reduce((max, a) =>
        monthlyUnits(a) > monthlyUnits(max) ? a : max
      )
    : null;

  return (
    <ApplianceContext.Provider
      value={{
        appliances,
        rate,
        setRate,
        loading,
        error,
        addAppliance,
        updateAppliance,
        removeAppliance,
        monthlyUnits,
        totalUnits,
        totalCost,
        topConsumer,
      }}
    >
      {children}
    </ApplianceContext.Provider>
  );
}

export function useAppliances() {
  return useContext(ApplianceContext);
}
