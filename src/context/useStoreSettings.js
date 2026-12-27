import { useContext } from "react";
import { StoreSettingsContext } from "./storeSettingsContextObj.js";

export const useStoreSettings = () => {
  return useContext(StoreSettingsContext);
};
