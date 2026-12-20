
import {
  ref,
  push,
  update,
  remove,
} from "firebase/database";

import { db } from "@/lib/firebase";

// CREATE appliance
export async function addApplianceToDB(uid, appliance) {
  const appliancesRef = ref(
    db,
    `users/${uid}/appliances`
  );

  const newRef = push(appliancesRef);

  await update(newRef, {
    ...appliance,
    createdAt: Date.now(),
  });

  return {
    id: newRef.key,
    ...appliance,
  };
}

// UPDATE appliance
export async function updateApplianceInDB(
  uid,
  id,
  appliance
) {
  const applianceRef = ref(
    db,
    `users/${uid}/appliances/${id}`
  );

  await update(applianceRef, appliance);
}

// DELETE appliance
export async function deleteApplianceFromDB(uid, id) {
  const applianceRef = ref(
    db,
    `users/${uid}/appliances/${id}`
  );

  await remove(applianceRef);
}
